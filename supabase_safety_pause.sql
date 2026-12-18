-- VESTORA temporary financial safety pause
-- Run this AFTER the base schema, supabase_functions.sql and referral migrations.
-- This is a server-side permission change; hiding buttons in the browser is not security.
-- It blocks new deposit submissions, withdrawal submissions/reviews and referral-profit recording.
-- Existing records are preserved. Do not rerun the grants in supabase_functions.sql afterward.

begin;
revoke insert, update, delete on table public.deposits from anon, authenticated;
revoke insert, update, delete on table public.withdrawals from anon, authenticated;
revoke insert, update, delete on table public.transactions from anon, authenticated;
revoke insert, update, delete on table public.referral_commissions from anon, authenticated;

do $$
begin
  if to_regprocedure('public.submit_withdrawal(numeric,text,text)') is not null then
    execute 'revoke all on function public.submit_withdrawal(numeric,text,text) from public, anon, authenticated';
  end if;
  if to_regprocedure('public.admin_review_deposit(uuid,boolean)') is not null then
    execute 'revoke all on function public.admin_review_deposit(uuid,boolean) from public, anon, authenticated';
  end if;
  if to_regprocedure('public.admin_review_withdrawal(uuid,text)') is not null then
    execute 'revoke all on function public.admin_review_withdrawal(uuid,text) from public, anon, authenticated';
  end if;
  if to_regprocedure('public.admin_record_referral_profit(uuid,numeric,text)') is not null then
    execute 'revoke all on function public.admin_record_referral_profit(uuid,numeric,text) from public, anon, authenticated';
  end if;
end
$$;
commit;
