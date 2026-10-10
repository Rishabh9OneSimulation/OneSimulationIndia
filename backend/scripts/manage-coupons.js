#!/usr/bin/env node
/**
 * One-shot coupon manager. Run from the backend/ directory.
 *
 * Usage:
 *   node scripts/manage-coupons.js list
 *   node scripts/manage-coupons.js sync-default     (renames AIFRS30 -> AIRFS30 + ensures OBLS10/OBLS20 private coupons exist)
 *   node scripts/manage-coupons.js add CODE PERCENT [public|private]
 *                                                   e.g.  node scripts/manage-coupons.js add DIWALI50 50 public
 *   node scripts/manage-coupons.js disable CODE
 *   node scripts/manage-coupons.js enable CODE
 *   node scripts/manage-coupons.js delete CODE
 *
 * Reads DB creds from backend/.env (same as server.js).
 */

const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const mysql = require('mysql2/promise');

function getMysqlConfig() {
  return {
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME,
    port: Number(process.env.DB_PORT) || 3306,
    connectTimeout: 10000,
  };
}

async function withConn(fn) {
  const required = ['DB_HOST', 'DB_USER', 'DB_NAME'];
  const missing = required.filter((k) => !process.env[k]);
  if (missing.length) {
    console.error(`Missing DB env: ${missing.join(', ')}`);
    process.exit(1);
  }
  const connection = await mysql.createConnection(getMysqlConfig());
  try {
    return await fn(connection);
  } finally {
    await connection.end();
  }
}

/**
 * Best-effort: ping the running backend to drop its in-memory coupon cache
 * so admin changes show up instantly instead of waiting for the 60s TTL.
 * Silent no-op when the server isn't running or unreachable.
 */
async function flushBackendCouponCache() {
  const port = Number(process.env.PORT) || 4004;
  const url = `http://127.0.0.1:${port}/api/coupons/refresh-cache`;
  try {
    const controller = new AbortController();
    const t = setTimeout(() => controller.abort(), 1500);
    const res = await fetch(url, { method: 'POST', signal: controller.signal });
    clearTimeout(t);
    if (res.ok) console.log('Notified backend to refresh coupon cache.');
  } catch (_e) {
    // Server may not be running locally — that's fine.
  }
}

async function listCoupons() {
  await withConn(async (db) => {
    const [rows] = await db.execute(
      `SELECT id, code, label, discount_percent, is_active, is_public,
              product_scope, applies_to, usage_count, usage_limit, valid_until
       FROM coupons
       ORDER BY discount_percent DESC, id ASC`
    );
    if (rows.length === 0) {
      console.log('No coupons in DB.');
      return;
    }
    console.table(rows);
  });
}

async function syncDefault() {
  await withConn(async (db) => {
    const [renamed] = await db.execute(
      `UPDATE coupons SET code = 'AIRFS30', is_public = 1, is_active = 1, discount_percent = 30
       WHERE code = 'AIFRS30'`
    );
    if (renamed.affectedRows > 0) {
      console.log(`Renamed AIFRS30 -> AIRFS30 (${renamed.affectedRows} row)`);
    } else {
      console.log('No AIFRS30 row found — nothing to rename.');
    }

    const upserts = [
      ['OBLS10', 'Insider discount – 10% off', 10.0],
      ['OBLS20', 'Insider discount – 20% off', 20.0],
    ];
    for (const [code, label, percent] of upserts) {
      const [result] = await db.execute(
        `INSERT INTO coupons
           (code, label, discount_percent, is_active, is_public, product_scope, applies_to, notes)
         VALUES (?, ?, ?, 1, 0, 'bulls_eye', 'full', 'Private — share manually with select customers')
         ON DUPLICATE KEY UPDATE
           label = VALUES(label),
           discount_percent = VALUES(discount_percent),
           is_active = 1,
           is_public = 0,
           product_scope = 'bulls_eye',
           applies_to = 'full'`,
        [code, label, percent]
      );
      const action = result.affectedRows > 1 ? 'updated' : 'added';
      console.log(`${action.padEnd(8)} ${code} (${percent}% private)`);
    }
  });
  await flushBackendCouponCache();
  await listCoupons();
}

async function addCoupon(code, percent, visibility) {
  if (!code || !percent) {
    console.error('Usage: add CODE PERCENT [public|private]');
    process.exit(1);
  }
  const isPublic = String(visibility || 'private').toLowerCase() === 'public' ? 1 : 0;
  const p = Number(percent);
  if (!Number.isFinite(p) || p <= 0 || p >= 100) {
    console.error('Percent must be a number between 0 and 100.');
    process.exit(1);
  }
  await withConn(async (db) => {
    await db.execute(
      `INSERT INTO coupons
         (code, label, discount_percent, is_active, is_public, product_scope, applies_to, notes)
       VALUES (?, ?, ?, 1, ?, 'bulls_eye', 'full', ?)
       ON DUPLICATE KEY UPDATE
         label = VALUES(label),
         discount_percent = VALUES(discount_percent),
         is_active = 1,
         is_public = VALUES(is_public),
         product_scope = 'bulls_eye',
         applies_to = 'full'`,
      [
        code.toUpperCase(),
        `${isPublic ? 'Public' : 'Private'} discount – ${p}% off`,
        p,
        isPublic,
        isPublic ? 'Public coupon added via script' : 'Private coupon added via script',
      ]
    );
    console.log(`Added/updated ${code.toUpperCase()} (${p}% ${isPublic ? 'public' : 'private'})`);
  });
  await flushBackendCouponCache();
}

async function toggleActive(code, isActive) {
  if (!code) {
    console.error('Usage: enable|disable CODE');
    process.exit(1);
  }
  await withConn(async (db) => {
    const [r] = await db.execute(
      `UPDATE coupons SET is_active = ? WHERE code = ?`,
      [isActive ? 1 : 0, code.toUpperCase()]
    );
    console.log(`${isActive ? 'Enabled' : 'Disabled'} ${code.toUpperCase()} (${r.affectedRows} row affected)`);
  });
  await flushBackendCouponCache();
}

async function deleteCoupon(code) {
  if (!code) {
    console.error('Usage: delete CODE');
    process.exit(1);
  }
  await withConn(async (db) => {
    const [r] = await db.execute(`DELETE FROM coupons WHERE code = ?`, [code.toUpperCase()]);
    console.log(`Deleted ${code.toUpperCase()} (${r.affectedRows} row affected)`);
  });
  await flushBackendCouponCache();
}

async function main() {
  const [, , cmd, ...args] = process.argv;
  switch (String(cmd || '').toLowerCase()) {
    case 'list':
      return listCoupons();
    case 'sync-default':
      return syncDefault();
    case 'add':
      return addCoupon(args[0], args[1], args[2]);
    case 'enable':
      return toggleActive(args[0], true);
    case 'disable':
      return toggleActive(args[0], false);
    case 'delete':
      return deleteCoupon(args[0]);
    default:
      console.log('Commands:');
      console.log('  list                                  — show all coupons');
      console.log('  sync-default                          — rename AIFRS30->AIRFS30 + upsert OBLS10/OBLS20');
      console.log('  add CODE PERCENT [public|private]     — add or update a coupon');
      console.log('  enable CODE                           — re-enable a coupon');
      console.log('  disable CODE                          — disable a coupon (kept in DB)');
      console.log('  delete CODE                           — permanently delete a coupon');
      process.exit(1);
  }
}

main().catch((err) => {
  console.error('Failed:', err.message);
  process.exit(1);
});
