VESTORA WEBSITE UPDATE PACKAGE
===============================

IMPORTANT: GitHub Pages does not extract ZIP files. Extract this archive first,
then upload/replace the three website files in the repository ROOT:
  index.html
  styles.css
  app.js
They must sit beside one another in the root, not inside a nested folder.

Visible changes:
- Three tiers: STARTER, PRO, ELITE.
- Seven-day simple calculator; plan is selected from the entered amount.
- Referral panel in the signed-in account dashboard.
- Personal referral link and 15% / 10% / 5% commission rates.
- Cache versions bumped in index.html so browsers request the updated CSS/JS.

Supabase SQL is in /supabase and is not executed by GitHub Pages.
Run supabase_referrals.sql in Supabase SQL Editor after the original tables
exist. Run supabase_functions.sql only if it was not already applied.

The referral database function records commission entries only after an admin
has independently verified real, realized profit. It does not pay commissions
or add them to a withdrawable balance. Calculator values are hypothetical.

Do not put service_role keys, database passwords, wallet private keys, or seed
phrases in website files.
