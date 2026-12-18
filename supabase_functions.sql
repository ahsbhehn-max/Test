-- VESTORA v3 secure request workflow migration
-- Run this AFTER the initial tables/policies setup in Supabase SQL Editor.
-- Safe to re-run: functions and the unique index are replaced/idempotent.

create unique index if not exists transactions_one_financial_entry_per_reference
on public.transactions (transaction_type, reference_id)
where reference_id is not null
  and transaction_type in ('deposit', 'withdrawal');

-- Admin lookup. This function is intentionally evaluated in the database,
-- not trusted from a browser-side flag.
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select exists (
    select 1
    from public.admin_users
    where user_id = auth.uid()
  );
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to authenticated;

-- Users can only create a withdrawal through the guarded RPC below.
drop policy if exists "Users submit pending withdrawals" on public.withdrawals;
revoke insert, update, delete on public.withdrawals from anon, authenticated;
grant select on public.withdrawals to authenticated;

-- A user can submit a withdrawal only when their ledger balance, less all
-- pending reservations, covers the requested amount. The per-user advisory
-- lock prevents concurrent requests from reserving the same funds twice.
create or replace function public.submit_withdrawal(
  p_amount numeric,
  p_network text,
  p_wallet_address text
)
returns uuid
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_user uuid := auth.uid();
  v_balance numeric(20,8);
  v_reserved numeric(20,8);
  v_id uuid;
  v_address text := trim(coalesce(p_wallet_address, ''));
begin
  if v_user is null then
    raise exception 'You must be signed in.';
  end if;

  perform pg_advisory_xact_lock(hashtextextended(v_user::text, 0));

  if p_amount is null or p_amount <= 0 then
    raise exception 'Invalid withdrawal amount.';
  end if;

  if p_network not in ('TRC20', 'ERC20', 'BEP20') then
    raise exception 'Unsupported network.';
  end if;

  if p_network = 'TRC20' and v_address !~ '^T[1-9A-HJ-NP-Za-km-z]{33}$' then
    raise exception 'Invalid TRC20 address format.';
  end if;

  if p_network in ('ERC20', 'BEP20') and v_address !~ '^0x[0-9A-Fa-f]{40}$' then
    raise exception 'Invalid EVM address format.';
  end if;

  select coalesce(sum(amount), 0)
  into v_balance
  from public.transactions
  where user_id = v_user;

  select coalesce(sum(amount), 0)
  into v_reserved
  from public.withdrawals
  where user_id = v_user
    and status = 'pending';

  if v_balance - v_reserved < p_amount then
    raise exception 'Insufficient available balance.';
  end if;

  insert into public.withdrawals (user_id, amount, network, wallet_address, status)
  values (v_user, p_amount, p_network, v_address, 'pending')
  returning id into v_id;

  return v_id;
end;
$$;

-- Admin deposit review: status change and ledger credit are one transaction.
-- Row locking and the unique ledger index prevent duplicate credits.
create or replace function public.admin_review_deposit(
  p_deposit_id uuid,
  p_approve boolean
)
returns void
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_row public.deposits%rowtype;
begin
  if not public.is_admin() then
    raise exception 'Not authorized.';
  end if;

  select * into v_row
  from public.deposits
  where id = p_deposit_id
  for update;

  if not found then
    raise exception 'Deposit request not found.';
  end if;

  if v_row.status <> 'pending' then
    raise exception 'This deposit request has already been reviewed.';
  end if;

  if p_approve then
    insert into public.transactions (user_id, amount, transaction_type, reference_id, note)
    values (v_row.user_id, v_row.amount, 'deposit', v_row.id, 'Admin-approved deposit');

    update public.deposits
    set status = 'approved', reviewed_by = auth.uid(), reviewed_at = now()
    where id = v_row.id;
  else
    update public.deposits
    set status = 'rejected', reviewed_by = auth.uid(), reviewed_at = now()
    where id = v_row.id;
  end if;
end;
$$;

-- Admin can mark a withdrawal paid only after the off-chain transfer is sent,
-- or reject the request. A paid withdrawal creates exactly one ledger debit.
create or replace function public.admin_review_withdrawal(
  p_withdrawal_id uuid,
  p_action text
)
returns void
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_row public.withdrawals%rowtype;
  v_balance numeric(20,8);
  v_reserved numeric(20,8);
begin
  if not public.is_admin() then
    raise exception 'Not authorized.';
  end if;

  if p_action is null or p_action not in ('paid', 'rejected') then
    raise exception 'Invalid withdrawal action.';
  end if;

  select * into v_row
  from public.withdrawals
  where id = p_withdrawal_id
  for update;

  if not found then
    raise exception 'Withdrawal request not found.';
  end if;

  perform pg_advisory_xact_lock(hashtextextended(v_row.user_id::text, 0));

  if v_row.status <> 'pending' then
    raise exception 'This withdrawal request has already been reviewed.';
  end if;

  if p_action = 'paid' then
    select coalesce(sum(amount), 0)
    into v_balance
    from public.transactions
    where user_id = v_row.user_id;

    select coalesce(sum(amount), 0)
    into v_reserved
    from public.withdrawals
    where user_id = v_row.user_id
      and status = 'pending';

    if v_balance < v_reserved then
      raise exception 'Ledger balance does not cover pending withdrawals.';
    end if;

    insert into public.transactions (user_id, amount, transaction_type, reference_id, note)
    values (v_row.user_id, -v_row.amount, 'withdrawal', v_row.id, 'Admin-marked withdrawal paid');

    update public.withdrawals
    set status = 'paid', reviewed_by = auth.uid(), reviewed_at = now()
    where id = v_row.id;
  else
    update public.withdrawals
    set status = 'rejected', reviewed_by = auth.uid(), reviewed_at = now()
    where id = v_row.id;
  end if;
end;
$$;

revoke all on function public.submit_withdrawal(numeric, text, text) from public;
revoke all on function public.admin_review_deposit(uuid, boolean) from public;
revoke all on function public.admin_review_withdrawal(uuid, text) from public;
grant execute on function public.submit_withdrawal(numeric, text, text) to authenticated;
grant execute on function public.admin_review_deposit(uuid, boolean) to authenticated;
grant execute on function public.admin_review_withdrawal(uuid, text) to authenticated;

-- Client-side reads and deposit request inserts remain governed by the RLS
-- policies created in the initial schema. The client cannot write ledger rows.
revoke insert, update, delete on public.transactions from anon, authenticated;
grant select on public.transactions to authenticated;
revoke update, delete on public.deposits from anon, authenticated;
grant select, insert on public.deposits to authenticated;

