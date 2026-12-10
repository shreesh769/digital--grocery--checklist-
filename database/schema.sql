CREATE TABLE products (
 id INT AUTO_INCREMENT PRIMARY KEY,
 category VARCHAR(100) NOT NULL,
 name VARCHAR(150) NOT NULL,
 brand_examples VARCHAR(255) DEFAULT '',
 icon VARCHAR(16) DEFAULT '🛒',
 unit VARCHAR(30) DEFAULT 'piece',
 is_active TINYINT(1) NOT NULL DEFAULT 1,
 UNIQUE KEY unique_product (category,name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE stock_reports (
 id BIGINT AUTO_INCREMENT PRIMARY KEY,
 product_id INT NOT NULL,
 status ENUM('available','out_of_stock') NOT NULL,
 note VARCHAR(255) DEFAULT NULL,
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 INDEX idx_product_created(product_id,created_at),
 CONSTRAINT fk_stock_product FOREIGN KEY(product_id) REFERENCES products(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
