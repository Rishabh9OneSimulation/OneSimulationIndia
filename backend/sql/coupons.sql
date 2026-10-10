-- =====================================================================
-- Coupons reference SQL
-- =====================================================================
-- The `coupons` table is auto-created on backend startup by
-- ensureCouponsTable() in server.js, and an `AIRFS30` row is seeded only
-- when the table is completely empty (brand-new install). Once any row
-- exists, the seed never runs again — so you can safely rename or delete
-- the default coupon without it coming back on the next restart.
--
-- Schema (kept in sync with ensureCouponsTable):
--   id                INT UNSIGNED PK AUTO_INCREMENT
--   code              VARCHAR(64)   UNIQUE   — coupon code (uppercase)
--   label             VARCHAR(255)           — display text
--   discount_percent  DECIMAL(5,2)           — e.g. 30.00 for 30%
--   is_active         TINYINT(1)   DEFAULT 1 — soft-disable without delete
--   is_public         TINYINT(1)   DEFAULT 1 — 1 = shown in "Available coupons"
--                                              0 = private (only works if typed)
--   product_scope     VARCHAR(64)  DEFAULT 'all'
--                                            — 'all' or e.g. 'bulls_eye'
--   applies_to        VARCHAR(16)  DEFAULT 'full'
--                                            — 'full' / 'deposit' / 'both'
--   min_order_amount  INT UNSIGNED NULL      — rupees, NULL = no minimum
--   valid_from        DATETIME     NULL      — NULL = always-from
--   valid_until       DATETIME     NULL      — NULL = no expiry
--   usage_limit       INT UNSIGNED NULL      — NULL = unlimited
--   usage_count       INT UNSIGNED DEFAULT 0 — auto-incremented on use
--   notes             TEXT         NULL      — admin notes
--   created_at, updated_at TIMESTAMP
-- =====================================================================


-- ---------------------------------------------------------------------
-- 1. View all coupons
-- ---------------------------------------------------------------------
SELECT id, code, label, discount_percent, is_active, is_public,
       product_scope, applies_to, valid_until, usage_count, usage_limit
FROM coupons
ORDER BY id DESC;


-- 2. Add a new PUBLIC coupon (shows up in "Available coupons" list)
--    Example: 20% off for Bull's Eye, valid till 31 Dec 2026.
-- ---------------------------------------------------------------------
INSERT INTO coupons
  (code, label, discount_percent, is_active, is_public, product_scope,
   applies_to, valid_until, notes)
VALUES
  ('NEWYEAR20', 'New Year Sale – 20% off', 20.00, 1, 1, 'bulls_eye',
   'full', '2026-12-31 23:59:59', 'Public landing campaign');

--    Example 2: 50% off for B.R.E.V.A (EARLYBIRD)
-- ---------------------------------------------------------------------
INSERT INTO coupons
  (code, label, discount_percent, is_active, is_public, product_scope,
   applies_to, valid_until, notes)
VALUES
  ('EARLYBIRD', 'Brava Launch Offer – 50% off', 50.00, 1, 1, 'brava',
   'full', '2026-12-31 23:59:59', 'Public landing campaign for Brava');


-- ---------------------------------------------------------------------
-- 3. Add a PRIVATE coupon (hidden from list, applies only when typed)
--    Example: 50% off for a specific partner, limited to 5 uses.
-- ---------------------------------------------------------------------
INSERT INTO coupons
  (code, label, discount_percent, is_active, is_public, product_scope,
   applies_to, usage_limit, notes)
VALUES
  ('PARTNER50', 'Partner exclusive – 50% off', 50.00, 1, 0, 'bulls_eye',
   'full', 5, 'Shared privately with XYZ partner');


-- ---------------------------------------------------------------------
-- 4. Disable a coupon (keeps history, stops new usage)
-- ---------------------------------------------------------------------
UPDATE coupons SET is_active = 0 WHERE code = 'AIRFS30';


-- ---------------------------------------------------------------------
-- 5. Re-enable a disabled coupon
-- ---------------------------------------------------------------------
UPDATE coupons SET is_active = 1 WHERE code = 'AIRFS30';


-- ---------------------------------------------------------------------
-- 6. Change discount percent
-- ---------------------------------------------------------------------
UPDATE coupons SET discount_percent = 25.00 WHERE code = 'AIRFS30';


-- ---------------------------------------------------------------------
-- 7. Make an existing coupon PRIVATE / PUBLIC
-- ---------------------------------------------------------------------
UPDATE coupons SET is_public = 0 WHERE code = 'AIRFS30';  -- hide from list
UPDATE coupons SET is_public = 1 WHERE code = 'AIRFS30';  -- show in list


-- ---------------------------------------------------------------------
-- 8. Set / extend an expiry
-- ---------------------------------------------------------------------
UPDATE coupons SET valid_until = '2026-07-31 23:59:59' WHERE code = 'AIRFS30';
UPDATE coupons SET valid_until = NULL                  WHERE code = 'AIRFS30'; -- remove expiry


-- ---------------------------------------------------------------------
-- 9. Cap total redemptions
-- ---------------------------------------------------------------------
UPDATE coupons SET usage_limit = 100 WHERE code = 'AIRFS30';
UPDATE coupons SET usage_limit = NULL WHERE code = 'AIRFS30'; -- unlimited


-- ---------------------------------------------------------------------
-- 10. Delete a coupon permanently (prefer is_active = 0 in production)
-- ---------------------------------------------------------------------
DELETE FROM coupons WHERE code = 'OLD_CAMPAIGN';


-- ---------------------------------------------------------------------
-- 11. See orders that used a given coupon
-- ---------------------------------------------------------------------
SELECT id, customer_name, email, created_at,
       coupon_code, coupon_percent, discount_amount_rupees,
       original_amount_rupees, total_amount_rupees
FROM bulls_eye_confirmed_orders
WHERE coupon_code = 'AIRFS30'
ORDER BY created_at DESC;


-- ---------------------------------------------------------------------
-- 12. Rename a coupon code (e.g. fix a typo)
-- ---------------------------------------------------------------------
UPDATE coupons SET code = 'AIRFS30' WHERE code = 'AIFRS30';
