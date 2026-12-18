VESTORA WEBSITE UPDATE PACKAGE
===============================

IMPORTANT: GitHub Pages does not extract ZIP files. Extract this archive first,
then upload/replace the three website files in the repository ROOT:
  index.html
  styles.css
  app.js
They must sit beside one another in the root, not inside a nested folder.

Visible changes:
- Three account tiers: STARTER, PRO, ELITE. No daily return is advertised.
- User-controlled hypothetical annual-rate calculator; the account tier is selected from the entered amount.
- Referral panel in the signed-in account dashboard.
- Referral panel hidden pending legal and compliance review.
- Cache versions bumped in index.html so browsers request the updated CSS/JS.

Supabase SQL files are stored in the repository ROOT and are not executed by GitHub Pages.
For the temporary safety pause, run supabase_safety_pause.sql in Supabase SQL Editor AFTER all previous schema/function migrations. This revokes authenticated access to deposit submission, withdrawal submission/review, and referral-profit recording. It does not delete historical records.
Do not re-run supabase_functions.sql after the pause migration, because it grants transaction RPC permissions again.

The referral database function records commission entries only after an admin
has independently verified real, realized profit. It does not pay commissions
or add them to a withdrawable balance. Calculator values are hypothetical.

Do not put service_role keys, database passwords, wallet private keys, or seed
phrases in website files.
