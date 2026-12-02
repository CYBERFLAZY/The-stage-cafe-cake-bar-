THE STAGE CAFE & CAKE BAR — POS OFFLINE PROTOTYPE v2

FILES
- index.html: POS application (replace the current GitHub Pages index.html)
- service-worker.js: offline page cache (upload beside index.html in the same folder)

GITHUB PAGES INSTALL
1. Open the repository used by your GitHub Pages website.
2. Upload/replace index.html in the published root folder.
3. Upload service-worker.js into that same folder.
4. Commit the changes and wait for GitHub Pages to publish.
5. Open the website in Chrome while online once. The service worker can then cache the app for later offline opening.

DEMO LOGINS (NOT SECURE; DO NOT USE FOR REAL STAFF ACCOUNTS)
Admin:   username admin   password stage123
Cashier: username cashier password cashier123
Steward: username steward password steward123
Choose the matching role on the login screen.

INCLUDED IN THIS PROTOTYPE
- Role-based demo screens for Admin, Cashier and Steward
- Dine-in order creation for Tables 01–20, Ram and Varenda
- Existing embedded Stage Cafe menu and prices
- Local device order storage (works without internet once app has been cached)
- Kitchen order queue and status updates
- KOT and bill print layouts sized for 80mm paper (browser print dialog)
- Table occupancy view, daily paid-sales summary, JSON order export
- Service worker for offline app-shell caching

IMPORTANT LIMITATIONS BEFORE LIVE USE
- Orders are stored in the browser on each device only. Different phones/computers do NOT share orders yet.
- The app displays pending-sync status but no cloud/server API has been configured; automatic cross-device synchronization is NOT active.
- Demo usernames/passwords are visible in the HTML and are not secure authentication. A server-side login, permissions, database, backups and audit log are required before live use.
- Browser printing opens a print dialog. Silent automatic printing to the cashier and kitchen printers requires a Windows print bridge and exact printer connection details.
- Payments are recorded as paid/unpaid only; no card/payment gateway integration is included.

This is a development prototype for testing the workflow, not a production-ready restaurant ERP.
