-- Run once against the database named in DB_NAME (MySQL 5.7+).
-- B.R.E.V.A paid orders (Razorpay verified) only — no draft / cancelled rows.
-- Backend also auto-creates this table on startup via ensureBravaConfirmedOrdersTable().

CREATE TABLE IF NOT EXISTS brava_confirmed_orders (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  product_name VARCHAR(255) NOT NULL,
  customer_name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  contact_number VARCHAR(64) NOT NULL,
  message TEXT NULL,
  location VARCHAR(255) NOT NULL,
  institution VARCHAR(255) NOT NULL,
  delivery_address TEXT NOT NULL,
  terms_accepted TINYINT(1) NOT NULL DEFAULT 0,
  draft_reference VARCHAR(128) NULL COMMENT 'Client draft id e.g. DRAFT_*',
  total_amount_rupees INT UNSIGNED NOT NULL,
  advance_percent TINYINT UNSIGNED NOT NULL,
  advance_amount_rupees INT UNSIGNED NOT NULL,
  remaining_amount_rupees INT UNSIGNED NOT NULL,
  coupon_code VARCHAR(64) NULL,
  coupon_percent DECIMAL(5,2) NULL,
  discount_amount_rupees INT UNSIGNED NULL,
  original_amount_rupees INT UNSIGNED NULL,
  razorpay_order_id VARCHAR(64) NOT NULL,
  razorpay_payment_id VARCHAR(64) NOT NULL,
  payment_response_json JSON NULL,
  ip_address VARCHAR(45) NULL,
  user_agent TEXT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_brava_razorpay_payment_id (razorpay_payment_id),
  KEY idx_brava_razorpay_order_id (razorpay_order_id),
  KEY idx_brava_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
