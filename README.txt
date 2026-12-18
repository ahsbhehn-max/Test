VESTORA - Connected frontend package

FILES
- index.html: site structure
- app.js: Supabase Auth, user dashboard, deposit/withdraw requests and admin review UI
- styles.css: visual styles
- supabase_functions.sql: required secure database functions for withdrawal requests and admin review

IMPORTANT SETUP
1. The frontend contains the Supabase project URL and the public publishable key only.
2. In Supabase SQL Editor, run supabase_functions.sql AFTER the initial database schema from the previous setup.
3. Confirm the admin user's UUID is present in public.admin_users.
4. In Supabase Authentication settings, configure the allowed site URL and email confirmation behavior.
5. Publish all four website files to the same folder on GitHub Pages or your host.

FINANCIAL SAFETY
- The site records requests; it does not automatically send or receive blockchain transfers.
- A deposit request is not a confirmed deposit. Verify the transaction independently on the correct chain before approving it.
- Mark a withdrawal as PAID only after you have actually sent the USDT.
- The displayed wallet addresses are the addresses supplied by the site owner. Verify them from your own wallet and confirm they accept USDT on the selected network before any live use.
- Calculator results are hypothetical arithmetic only. Plan tiers do not promise or imply returns.
- This package is not a licensed investment/custody platform. Do not solicit or accept customer funds unless all applicable licensing, consumer-protection, AML/KYC, custody, tax and operational requirements have been independently satisfied.

NOTES
- The current admin table displays user UUID prefixes, not personal identity details.
- No proof-image upload is implemented in this version; the transaction hash is required.
- A production deployment should add server-side monitoring, audit logging, rate limiting, backups, email verification, stronger admin MFA, and a tested incident/recovery process.
