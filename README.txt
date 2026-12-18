# VESTORA front-end demo

## Files
- `index.html`: all page structure
- `styles.css`: responsive navy/gold design
- `app.js`: six-language UI, plan cards, calculator and local demo activity

## Run
Open `index.html` in a browser, or upload all three files to the same folder in a GitHub Pages repository.

## Important limitations
This is a working **front-end demonstration**, not a production investment platform:
- No real login, server, database, wallet integration, deposits, withdrawals, trades, referrals or admin permissions.
- Demo activity is stored in the current browser using localStorage. It is not shared across devices and can be cleared by the user.
- Deposit and withdrawal forms only save local demonstration records. They do not move money.
- The calculator uses editable-in-code illustrative presets, not market data or real returns.
- Do not add wallet addresses or accept customer funds until a qualified backend, audited security controls, legal authorization, custody/payment arrangements and verified transaction processing are in place.

## Supabase / production
A production version requires a separate backend design: Supabase Auth, database tables, Row Level Security policies, server-side functions, admin role authorization, transaction verification and a ledger that cannot be edited from the browser. Never put a Supabase service-role key or private wallet key in frontend JavaScript. The public anon key alone does not make an application secure.
