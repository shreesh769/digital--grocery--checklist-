# Daily Basket — PHP + MySQL Grocery Checklist

## What is included
- PHP backend with JSON endpoints
- MySQL product catalogue and shared stock reports
- Product cards with simple visual icons
- Search, category filters and custom checklist entries
- Quantity controls
- Copy checklist and WhatsApp sharing
- English, Hindi, Kannada and Marathi interface translations; selector also lists Tamil, Telugu, Malayalam, Bengali, Gujarati, Punjabi and Odia (untranslated UI text falls back to English in this starter)
- Checklist saved in each visitor's browser; stock reports shared through MySQL

## Requirements
PHP 8+, MySQL or MariaDB, PDO MySQL extension, Apache/Nginx.

## Install locally with XAMPP
1. Install XAMPP.
2. Copy this project folder into `htdocs`.
3. Start Apache and MySQL from XAMPP.
4. Open `http://localhost/phpmyadmin`.
5. Create a database named `grocery_app`.
6. Select the database and import `database/schema.sql`.
7. Import `database/seed.sql`.
8. Edit `config.php` with your database name, username and password.
9. Open `http://localhost/daily-basket-php/`.

## Host online
Use a PHP + MySQL shared host. Create a database and user in the hosting control panel, import both SQL files using phpMyAdmin, upload the project files into `public_html` using File Manager, and update `config.php`. Use HTTPS. GitHub Pages and Cloudflare Pages cannot execute PHP.

## API
- GET `api/products.php`
- GET `api/stock.php`
- POST `api/stock.php` JSON: `{"product_id":1,"status":"out_of_stock","note":"Restock expected tomorrow"}`

## Important
The starter stock-report endpoint is public. Before production use, add authentication, rate limiting and moderation. Shared stock reports are database-backed; each person's shopping checklist is private to their browser. Product translations beyond the four implemented interface languages need to be reviewed and completed before advertising full 11-language support.
