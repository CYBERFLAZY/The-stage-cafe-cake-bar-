THE STAGE CAFE & CAKE BAR - OFFLINE-FIRST POS STARTER

Included:
- Existing dine-in menu and prices from the saved Stage Cafe dine-in POS HTML.
- Tables 01-20 plus Ram and Varenda.
- Browser offline cache (PWA) and IndexedDB order storage.
- Automatic retry sync to the included Node/SQLite API when online.
- Windows Electron wrapper and silent-print bridge foundation.

IMPORTANT BEFORE LIVE USE:
1. This is a starter build, not a fully deployed production POS.
2. Set API_BASE in index.html (or localStorage key stageCafeApi) to your deployed API URL.
3. Deploy server/ on a stable always-on computer/server with HTTPS and persistent disk.
4. Configure user authentication/roles, permissions, backups, audit logs, conflict handling and security before using real sales data. The sample API is intentionally a development starter and has no authentication.
5. Configure Windows printer names and test both 80mm printers. Printer model/connection and driver details must be confirmed; browser printing cannot silently choose a printer, while Electron bridge can.
6. For multiple terminals to see each other's orders instantly, add authenticated pull/snapshot sync and live updates; current sync endpoint accepts queued uploads only.

Run API:
  cd server
  npm install
  npm start

Run Windows desktop development:
  npm install
  npm run desktop

Build Windows installer:
  npm install
  npm run dist:win

Serve the PWA over HTTPS (or localhost) to enable service workers.
