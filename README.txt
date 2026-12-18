VESTORA - GITHUB + SUPABASE PACKAGE
==================================

GITHUB PAGES FILES
------------------
Upload these files to the ROOT of your GitHub Pages repository:
- index.html
- styles.css
- app.js

The ZIP includes a supabase/ folder containing the SQL migrations and this
README. GitHub Pages serves the site files; SQL files are NOT uploaded to run
on GitHub.

SUPABASE SQL FILES (RUN IN THIS ORDER)
--------------------------------------
1. supabase/supabase_functions.sql
   Secure withdrawal and admin review functions. Run if this migration has
   not already been applied. It is safe to re-run.

2. supabase/supabase_referrals.sql
   Adds personal referral codes, inviter attribution, referral commission
   records, and the admin-only function for recording commissions.

The original VESTORA core schema (profiles, admin_users, deposits, withdrawals,
transactions) must already exist, as in the previously configured project.
These migrations do not recreate or erase those tables.

PLANS
-----
The three illustrative plan bands and 7-day calculator are configured in
app.js, so a separate Supabase plans table is not required for this front-end
calculator:
- STARTER: 50 to less than 200 USDT; illustrative 2% daily; 7 days
- PRO: 200 to less than 500 USDT; illustrative 4.5% daily; 7 days
- ELITE: 500 USDT and above; illustrative 7% daily; 7 days
The calculation is simple arithmetic, not compounding. These unusually high
rates are not guaranteed returns and do not prove realized profits.

REFERRAL COMMISSIONS
--------------------
- Level 1: 15% of the referred user's verified, realized profit
- Level 2: 10% of that same verified profit
- Level 3: 5% of that same verified profit
Commissions are recorded only after an administrator independently verifies
that the source user's profit was actually realized. The SQL function does not
transfer funds or add commissions to withdrawable balances.

After verification, an administrator may record a real profit with:

select public.admin_record_referral_profit(
  'SOURCE_USER_UUID'::uuid,
  100.00,
  'UNIQUE_VERIFIED_PROFIT_REFERENCE'
);

Do not run this example with fabricated data. Reusing the same reference does
not duplicate commissions for the same beneficiary and level.

AUTHENTICATION SETTINGS
-----------------------
Registration and login use Supabase Auth. No service_role key belongs in the
website. In Supabase Dashboard > Authentication > URL Configuration, set the
Site URL to your deployed GitHub Pages URL and add that same URL to the allowed
Redirect URLs. Email confirmation behavior is controlled in Supabase Auth.

DEPLOYMENT
----------
1. Extract the ZIP and upload index.html, styles.css and app.js to the GitHub
   repository root.
2. In Supabase SQL Editor, run the SQL migrations in the order above.
3. Confirm the GitHub Pages URL in Supabase Auth URL Configuration.
4. Test with non-production accounts before any real use.

IMPORTANT
---------
The browser contains only the Supabase publishable key. Never add a
service_role key, database password, wallet private key, or seed phrase.
Deposits require independent on-chain verification before admin approval.
Withdrawals are manual. Referral commissions are records only, not automatic
payments. Do not accept customer funds without appropriate licensing, legal
review, custody/security controls, and operational capacity.
