# Daily Basket — Shopkeeper Edition

A mobile-first store stock and supplier restock assistant. PHP backend serves the product catalogue; inventory quantities, custom products and order list are stored in browser localStorage. No MySQL is required for this demo.

## Features
- PHP JSON product API and health endpoint
- 60 sample grocery and household products with brand examples, photographs and local names
- Search, categories and stock filters
- Update on-hand quantity and minimum stock levels
- In-stock, low-stock and out-of-stock status
- Add custom products
- Prepare supplier restock list with suggested order quantities
- Copy order / send to supplier through WhatsApp
- Copy or share low-stock report
- JSON backup and restore
- Dark mode and mobile-responsive layout
- Language selector for English, Hindi, Kannada and Marathi interface translations are available; the selector retains additional Indian language options for future translation. Catalogue names are primarily English with some Hindi local names.

## Render
Create a Web Service from this repository, choose Docker, branch main, root directory blank, Dockerfile path `./Dockerfile`. No database or environment variables are needed.

## Important demo limitation
Data is saved in the browser/device using localStorage. It is not synchronized across devices or shared between shop staff. Export a JSON backup regularly. A database and login system are needed for multi-device shared store inventory.

## Endpoints
- `/api/health.php`
- `/api/products.php`
