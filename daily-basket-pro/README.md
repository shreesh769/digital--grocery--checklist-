# Daily Basket — Shopkeeper's Companion

A mobile-first, offline-capable grocery inventory web app. It uses plain HTML, CSS and JavaScript. No SQL database or backend server is required.

## Deploy to Render (Static Site)

1. Upload the contents of this folder to the root of your GitHub repository.
2. In Render, choose **New → Static Site** and connect the repository.
3. Set **Build Command** to blank (or leave the default if Render permits).
4. Set **Publish Directory** to `.`.
5. Deploy. Render will provide a public URL.

Do not deploy this as a PHP web service; this version is a static website.

## Storage model

- Inventory is saved in the browser's `localStorage` on the current device/browser.
- Render only hosts the website files. It does not receive or store inventory records.
- Different devices and browsers have separate data.
- Clearing browser/site data can erase inventory. Use **Settings & backup → Download backup** regularly.
- Restore a JSON backup from **Settings & backup → Choose backup file**.
- This app does not send inventory data to a remote server.

## Features

- Dashboard with product, low-stock, out-of-stock and estimated stock-value summaries
- Add, edit and delete products
- Categories, units, quantities, minimum stock, purchase and selling prices
- Search and filter inventory
- Suggested restock planner with copy-list action
- Category overview and CSV report export
- JSON backup and restore
- Responsive layout for phones, tablets and desktops
- Service worker for offline app shell after first successful load

## Notes

This is a client-side app, not a multi-user cloud inventory system. It does not synchronize records between devices. For production use, test on the target browsers and keep backups. Browser storage can be cleared by the user or operating system; no website can guarantee permanent storage on a user's device.
