VESTORA FIXED v3
================

WHAT'S INCLUDED
- index.html: responsive site layout and pages
- styles.css: redesigned desktop/mobile layout
- app.js: complete 6-language UI, calculator, Supabase Auth, account dashboard,
  deposit requests, withdrawal requests and admin review
- supabase_functions.sql: guarded withdrawal and administrator review functions

IMPORTANT: EXISTING SUPABASE PROJECT
The frontend is configured with the VESTORA Supabase project URL and the public
publishable key. The key is designed for browser use; never put a secret or
service_role key in these files.

INSTALL STEPS
1. In Supabase SQL Editor, run supabase_functions.sql.
   This assumes the initial schema has already been created (profiles,
   admin_users, deposits, withdrawals and transactions) and your admin user ID
   has already been inserted into public.admin_users.
2. In Authentication > URL Configuration, set the correct Site URL to your
   published website address and add that address to the Redirect URLs list.
3. Upload/replace ALL THREE website files (index.html, styles.css, app.js) in
   the same folder on GitHub Pages or your hosting provider.
4. Open the published website in a private/incognito tab or clear the old cache.
5. Test account creation/login, then sign in with the existing admin account.
   The Admin link appears only after the authenticated account is found in
   public.admin_users.
6. Make a test deposit request using a transaction hash you can identify, then
   review it as admin. Do not approve unless the transfer is independently
   visible on the correct blockchain network.
7. Test withdrawals only with test ledger balance created by a genuinely
   verified and approved deposit. Do not insert fake balances for production.

LANGUAGES
Arabic, English, French, Spanish, Italian and Russian are translated across
navigation, plans, calculator, forms, dashboard, admin tables and status labels.
The Arabic interface uses RTL; the other languages use LTR.

PLANS AND CALCULATOR
The five named levels only classify amount ranges:
STARTER 50-199 USDT; SILVER 200-499; GOLD 500-1,499;
PLATINUM 1,500-4,999; VIP 5,000+.
Displayed day values are calculator presets only. They are not lock-up periods,
investment terms, or return promises. The calculator asks the visitor to enter
a hypothetical annual rate and shows a compound mathematical illustration.
It is not a forecast and must not be presented as guaranteed profit.

DEPOSITS AND WITHDRAWALS
- Deposit request: user submits amount, network and transaction hash.
- No balance is credited until an admin independently verifies the transfer
  and approves the request.
- Withdrawal request: the database function reserves available ledger balance.
- Admin should mark a withdrawal as paid only AFTER manually sending the USDT.
- The site does not automatically send or receive blockchain transfers.
- No proof-image upload is implemented in this version; the transaction hash
  is used for lookup and independent verification.

WALLET ADDRESSES
TRC20: TXvFrtjz3zBYbYpC6UNti3QE3Ld4BLzoRB
ERC20: 0x07B5B37A66BDA42C11C6bFb8CD3CB951E1e3dF9E
BEP20: 0x07B5B37A66BDA42C11C6bFb8CD3CB951E1e3dF9E
The ERC20 and BEP20 address values are identical as supplied by the site owner.
The owner must independently verify that the receiving wallet supports USDT on
both selected networks before any real transfer. A matching EVM address alone
does not prove that the wallet or token network is supported.

SAFETY AND PRODUCTION READINESS
This package is a request-tracking frontend with database-backed records. It
is not a licensed investment, exchange, custody or payment service. Do not
accept customer funds until legal licensing, customer disclosures, identity
checks where required, AML/sanctions obligations, custody controls, wallet
security, operational controls, monitoring, backups and incident recovery have
been independently addressed. Do not promise fixed or guaranteed returns.
