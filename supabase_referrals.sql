-- VESTORA referral program migration
-- Run AFTER the original schema and supabase_functions.sql.
-- This records referral relationships and commissions only when an admin
-- explicitly records a real, verified profit. It does NOT pay commissions.

alter table public.profiles
  add column if not exists referral_code text,
  add column if not exists referred_by uuid references auth.users(id) on delete set null;

update public.profiles
set referral_code = upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 10))
where referral_code is null or btrim(referral_code) = '';

alter table public.profiles
  alter column referral_code set default upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 10)),
  alter column referral_code set not null;

create unique index if not exists profiles_referral_code_unique
  on public.profiles (referral_code);
create index if not exists profiles_referred_by_idx
  on public.profiles (referred_by);

-- Attach an inviter using the referral code supplied during signup.
-- Invalid, missing, or self-referrals are ignored.
create or replace function public.attach_signup_referral()
returns trigger
language plpgsql
security definer
set search_path = public, auth, pg_temp
as $$
declare
  v_code text;
  v_referrer uuid;
begin
  select raw_user_meta_data ->> 'referral_code'
    into v_code
  from auth.users
  where id = new.user_id;

  if v_code is not null and btrim(v_code) <> '' then
    select user_id into v_referrer
    from public.profiles
    where upper(referral_code) = upper(btrim(v_code))
      and user_id <> new.user_id
    limit 1;
    new.referred_by := v_referrer;
  end if;
  return new;
end;
$$;

drop trigger if exists profiles_attach_signup_referral on public.profiles;
create trigger profiles_attach_signup_referral
before insert on public.profiles
for each row execute function public.attach_signup_referral();

-- Referral ownership and attribution are immutable after profile creation.
create or replace function public.prevent_referral_profile_edits()
returns trigger
language plpgsql
set search_path = public, pg_temp
as $$
begin
  if new.referral_code is distinct from old.referral_code
     or new.referred_by is distinct from old.referred_by then
    raise exception 'Referral code and inviter cannot be changed.';
  end if;
  return new;
end;
$$;

drop trigger if exists profiles_prevent_referral_edits on public.profiles;
create trigger profiles_prevent_referral_edits
before update on public.profiles
for each row execute function public.prevent_referral_profile_edits();

create table if not exists public.referral_commissions (
  id uuid primary key default gen_random_uuid(),
  beneficiary_user_id uuid not null references auth.users(id) on delete restrict,
  source_user_id uuid not null references auth.users(id) on delete restrict,
  level smallint not null check (level between 1 and 3),
  profit_amount numeric(20,8) not null check (profit_amount > 0),
  commission_rate numeric(6,5) not null check (commission_rate > 0 and commission_rate <= 1),
  commission_amount numeric(20,8) not null check (commission_amount > 0),
  source_reference text not null,
  created_at timestamptz not null default now(),
  unique (source_reference, beneficiary_user_id, level)
);

create index if not exists referral_commissions_beneficiary_idx
  on public.referral_commissions (beneficiary_user_id, created_at desc);

alter table public.referral_commissions enable row level security;
drop policy if exists "Users read own referral commissions" on public.referral_commissions;
create policy "Users read own referral commissions"
  on public.referral_commissions for select
  to authenticated
  using (beneficiary_user_id = auth.uid());

revoke insert, update, delete on public.referral_commissions from anon, authenticated;
grant select on public.referral_commissions to authenticated;

-- Admin-only recording endpoint. Call ONLY after independently verifying that
-- the source user has actually realized the stated profit. The source_reference
-- must be a unique internal reference for that realized-profit event.
create or replace function public.admin_record_referral_profit(
  p_source_user_id uuid,
  p_profit_amount numeric,
  p_source_reference text
)
returns integer
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_current_user uuid := p_source_user_id;
  v_referrer uuid;
  v_level integer := 1;
  v_rate numeric;
  v_count integer := 0;
begin
  if not public.is_admin() then
    raise exception 'Not authorized.';
  end if;
  if p_source_user_id is null or p_profit_amount is null or p_profit_amount <= 0 then
    raise exception 'A positive verified profit and source user are required.';
  end if;
  if p_source_reference is null or btrim(p_source_reference) = '' then
    raise exception 'A unique profit reference is required.';
  end if;

  while v_level <= 3 loop
    select referred_by into v_referrer
    from public.profiles
    where user_id = v_current_user;

    exit when v_referrer is null;

    v_rate := case v_level
      when 1 then 0.15
      when 2 then 0.10
      when 3 then 0.05
    end;

    insert into public.referral_commissions (
      beneficiary_user_id, source_user_id, level,
      profit_amount, commission_rate, commission_amount, source_reference
    ) values (
      v_referrer, p_source_user_id, v_level,
      p_profit_amount, v_rate, round(p_profit_amount * v_rate, 8), btrim(p_source_reference)
    )
    on conflict (source_reference, beneficiary_user_id, level) do nothing;

    if found then v_count := v_count + 1; end if;
    v_current_user := v_referrer;
    v_level := v_level + 1;
  end loop;
  return v_count;
end;
$$;

revoke all on function public.admin_record_referral_profit(uuid, numeric, text) from public;
grant execute on function public.admin_record_referral_profit(uuid, numeric, text) to authenticated;
