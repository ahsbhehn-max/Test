-- VESTORA secure request workflows (run once in Supabase SQL Editor)
-- This supplements the tables/policies created in the first setup step.

create unique index if not exists transactions_one_financial_entry_per_reference
on public.transactions (transaction_type, reference_id)
where reference_id is not null and transaction_type in ('deposit','withdrawal');

-- A signed-in user can request a withdrawal only if ledger balance minus
-- already-pending withdrawals covers the requested amount.
create or replace function public.submit_withdrawal(
  p_amount numeric,
  p_network text,
  p_wallet_address text
)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  v_user uuid := auth.uid();
  v_balance numeric(20,8);
  v_reserved numeric(20,8);
  v_id uuid;
begin
  if v_user is null then raise exception 'يجب تسجيل الدخول أولاً'; end if;
  perform pg_advisory_xact_lock(hashtextextended(v_user::text, 0));
  if p_amount is null or p_amount <= 0 then raise exception 'المبلغ غير صالح'; end if;
  if p_network not in ('TRC20','ERC20','BEP20') then raise exception 'الشبكة غير مدعومة'; end if;
  if length(trim(coalesce(p_wallet_address,''))) < 20 then raise exception 'عنوان المحفظة غير صالح'; end if;

  select coalesce(sum(amount),0) into v_balance
  from public.transactions where user_id = v_user;

  select coalesce(sum(amount),0) into v_reserved
  from public.withdrawals where user_id = v_user and status = 'pending';

  if v_balance - v_reserved < p_amount then
    raise exception 'الرصيد المتاح غير كافٍ';
  end if;

  insert into public.withdrawals(user_id, amount, network, wallet_address, status)
  values (v_user, p_amount, p_network, trim(p_wallet_address), 'pending')
  returning id into v_id;
  return v_id;
end;
$$;

-- Admin approves/rejects a deposit. Approval and ledger credit are atomic.
create or replace function public.admin_review_deposit(
  p_deposit_id uuid,
  p_approve boolean
)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  v_row public.deposits%rowtype;
begin
  if not public.is_admin() then raise exception 'غير مصرح'; end if;
  select * into v_row from public.deposits where id = p_deposit_id for update;
  if not found then raise exception 'طلب الإيداع غير موجود'; end if;
  if v_row.status <> 'pending' then raise exception 'تمت مراجعة هذا الطلب مسبقاً'; end if;

  if p_approve then
    insert into public.transactions(user_id, amount, transaction_type, reference_id, note)
    values (v_row.user_id, v_row.amount, 'deposit', v_row.id, 'Admin-approved deposit');
    update public.deposits set status='approved', reviewed_by=auth.uid(), reviewed_at=now() where id=v_row.id;
  else
    update public.deposits set status='rejected', reviewed_by=auth.uid(), reviewed_at=now() where id=v_row.id;
  end if;
end;
$$;

-- Admin marks a withdrawal as paid only after completing the external transfer,
-- or rejects it. The ledger debit and status update happen atomically.
create or replace function public.admin_review_withdrawal(
  p_withdrawal_id uuid,
  p_action text
)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  v_row public.withdrawals%rowtype;
  v_balance numeric(20,8);
  v_reserved numeric(20,8);
begin
  if not public.is_admin() then raise exception 'غير مصرح'; end if;
  if p_action not in ('paid','rejected') then raise exception 'إجراء غير صالح'; end if;

  select * into v_row from public.withdrawals where id=p_withdrawal_id for update;
  if not found then raise exception 'طلب السحب غير موجود'; end if;
  perform pg_advisory_xact_lock(hashtextextended(v_row.user_id::text, 0));
  if v_row.status <> 'pending' then raise exception 'تمت مراجعة هذا الطلب مسبقاً'; end if;

  if p_action = 'paid' then
    select coalesce(sum(amount),0) into v_balance
    from public.transactions where user_id=v_row.user_id;
    select coalesce(sum(amount),0) into v_reserved
    from public.withdrawals where user_id=v_row.user_id and status='pending';
    if v_balance < v_reserved then raise exception 'الرصيد الدفتري لا يغطي طلبات السحب المعلقة'; end if;

    insert into public.transactions(user_id, amount, transaction_type, reference_id, note)
    values (v_row.user_id, -v_row.amount, 'withdrawal', v_row.id, 'Admin-marked withdrawal paid');
    update public.withdrawals set status='paid', reviewed_by=auth.uid(), reviewed_at=now() where id=v_row.id;
  else
    update public.withdrawals set status='rejected', reviewed_by=auth.uid(), reviewed_at=now() where id=v_row.id;
  end if;
end;
$$;

grant execute on function public.submit_withdrawal(numeric,text,text) to authenticated;
grant execute on function public.admin_review_deposit(uuid,boolean) to authenticated;
grant execute on function public.admin_review_withdrawal(uuid,text) to authenticated;
