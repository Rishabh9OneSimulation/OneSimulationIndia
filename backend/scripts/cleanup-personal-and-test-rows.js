#!/usr/bin/env node
/**
 * Delete lead / enquiry rows for: (1) Syed Sharique–style names, (2) obvious test emails.
 *
 * Default name substrings (all text columns): "syed sharique", "syedsharique" only — not bare "sharique".
 * Default test rule (only on column named `email`): address looks like a test/sandbox mailbox
 * (%test@%, or @example.com / @example.org).
 *
 * Does not touch `users` (accounts) unless you add it back to ALLOWED_TABLES.
 *
 * Usage (from backend/):
 *   npm run cleanup-db-personal
 *   npm run cleanup-db-personal:execute
 *
 * Env:
 *   CLEANUP_NAME_SUBSTRINGS=syed sharique,syedsharique   # if set, replaces defaults
 *   CLEANUP_SKIP_TEST_EMAIL=1                           # skip test-email OR clauses
 *   CLEANUP_TEST_EMAIL_DOMAIN_HINTS=example.com,example.org
 *   CLEANUP_EXACT_EMAILS=a@x.com,b@y.com                # full addresses (LOWER match on `email`)
 *   CLEANUP_ONLY_EXACT_EMAILS=1                         # only delete those emails (ignore name/test rules)
 */

const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const mysql = require('mysql2/promise');

const ALLOWED_TABLES = [
  'product_orders',
  'bulls_eye_confirmed_orders',
  'demo_requests',
  'partner_inquiries',
  'brochure_downloads',
  'career_applications',
  'handson_bookings',
];

const STRING_TYPES = new Set([
  'varchar',
  'char',
  'text',
  'tinytext',
  'mediumtext',
  'longtext',
  'json',
]);

const DEFAULT_NAME_SUBSTRINGS = ['syed sharique', 'syedsharique'];

function normalizeNamePatterns() {
  const fromEnv = String(process.env.CLEANUP_NAME_SUBSTRINGS || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  const raw = fromEnv.length ? fromEnv : DEFAULT_NAME_SUBSTRINGS;
  const seen = new Set();
  const out = [];
  for (const p of raw) {
    const k = p.toLowerCase();
    if (!seen.has(k)) {
      seen.add(k);
      out.push(p);
    }
  }
  return out;
}

function testEmailDomainHints() {
  return String(process.env.CLEANUP_TEST_EMAIL_DOMAIN_HINTS || 'example.com,example.org')
    .split(',')
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);
}

function skipTestEmail() {
  return String(process.env.CLEANUP_SKIP_TEST_EMAIL || '').toLowerCase() === '1';
}

function parseExactEmails() {
  return String(process.env.CLEANUP_EXACT_EMAILS || '')
    .split(',')
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);
}

function onlyExactEmailsMode() {
  return String(process.env.CLEANUP_ONLY_EXACT_EMAILS || '').toLowerCase() === '1';
}

function getMysqlConfig() {
  return {
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME,
    port: Number(process.env.DB_PORT) || 3306,
    connectTimeout: 15000,
  };
}

async function tableExists(conn, name) {
  const [rows] = await conn.execute(
    `SELECT 1 AS ok FROM INFORMATION_SCHEMA.TABLES
     WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = ? AND TABLE_TYPE = 'BASE TABLE' LIMIT 1`,
    [name]
  );
  return rows.length > 0;
}

async function stringColumns(conn, tableName) {
  const [rows] = await conn.execute(
    `SELECT COLUMN_NAME, DATA_TYPE
     FROM INFORMATION_SCHEMA.COLUMNS
     WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = ?
     ORDER BY ORDINAL_POSITION ASC`,
    [tableName]
  );
  return rows.filter((r) => STRING_TYPES.has(String(r.DATA_TYPE).toLowerCase()));
}

function firstEmailLikeColumn(cols) {
  const names = cols.map((c) => String(c.COLUMN_NAME));
  const rank = (n) => {
    const l = n.toLowerCase();
    if (l === 'email') return 0;
    if (['customer_email', 'contact_email', 'user_email', 'applicant_email'].includes(l)) return 1;
    if (l.includes('email')) return 2;
    return 99;
  };
  const best = names.filter((n) => rank(n) < 99).sort((a, b) => rank(a) - rank(b))[0];
  return best ? String(best).replace(/`/g, '') : null;
}

function buildWhereForTable(cols, namePatterns, exactEmails, onlyExact) {
  const emailCn = firstEmailLikeColumn(cols);

  if (onlyExact) {
    if (!emailCn || !exactEmails.length) return { where: '0', args: [] };
    const ph = exactEmails.map(() => '?').join(', ');
    return {
      where: `LOWER(\`${emailCn}\`) IN (${ph})`,
      args: [...exactEmails],
    };
  }

  const orParts = [];
  const args = [];
  const addTestEmail = !skipTestEmail();
  const domains = testEmailDomainHints();

  for (const c of cols) {
    const cn = String(c.COLUMN_NAME).replace(/`/g, '');
    const isEmailCol = String(c.COLUMN_NAME).toLowerCase() === 'email';

    for (const pat of namePatterns) {
      const like = `%${pat.toLowerCase()}%`;
      orParts.push(`LOWER(\`${cn}\`) LIKE ?`);
      args.push(like);
    }

    if (addTestEmail && isEmailCol) {
      orParts.push(`LOWER(\`${cn}\`) LIKE ?`);
      args.push('%test@%');
      for (const d of domains) {
        orParts.push(`LOWER(\`${cn}\`) LIKE ?`);
        args.push(`%@${d}`);
      }
    }
  }

  if (exactEmails.length && emailCn) {
    const ph = exactEmails.map(() => '?').join(', ');
    orParts.push(`LOWER(\`${emailCn}\`) IN (${ph})`);
    args.push(...exactEmails);
  }

  return { where: orParts.join(' OR '), args };
}

async function main() {
  const execute = process.argv.includes('--execute');
  const exactEmails = parseExactEmails();
  const onlyExact = onlyExactEmailsMode();
  const namePatterns = onlyExact ? [] : normalizeNamePatterns();

  if (onlyExact) {
    if (!exactEmails.length) {
      console.error('CLEANUP_ONLY_EXACT_EMAILS=1 requires CLEANUP_EXACT_EMAILS (comma-separated).');
      process.exit(1);
    }
  } else if (!namePatterns.length) {
    console.error('No name patterns. Set CLEANUP_NAME_SUBSTRINGS or use defaults.');
    process.exit(1);
  }

  const cfg = getMysqlConfig();
  if (!cfg.host || !cfg.user || !cfg.database) {
    console.error('Missing DB_HOST, DB_USER, or DB_NAME in backend/.env');
    process.exit(1);
  }

  console.log(execute ? 'MODE: DELETE' : 'MODE: dry-run (counts only)');
  if (onlyExact) {
    console.log('Exact emails only (LOWER(`email`) IN …):', exactEmails.join(' | '));
  } else {
    console.log('Name substrings (all text cols):', namePatterns.join(' | '));
    if (exactEmails.length) {
      console.log('Also OR exact emails:', exactEmails.join(' | '));
    }
    if (skipTestEmail()) {
      console.log('Test-email rules: OFF');
    } else {
      console.log(
        'Test-email rules: ON on column `email`: %test@% +',
        testEmailDomainHints().map((d) => `%@${d}`).join(', ')
      );
    }
  }
  console.log('Tables:', ALLOWED_TABLES.join(', '));
  console.log('');

  const conn = await mysql.createConnection(cfg);
  try {
    for (const tableName of ALLOWED_TABLES) {
      if (!(await tableExists(conn, tableName))) {
        console.log(`[skip] ${tableName} — not in database`);
        continue;
      }
      const cols = await stringColumns(conn, tableName);
      if (!cols.length) {
        console.log(`[skip] ${tableName} — no string columns`);
        continue;
      }

      const { where, args } = buildWhereForTable(cols, namePatterns, exactEmails, onlyExact);
      if (!where || where === '0') {
        console.log(`[skip] ${tableName} — empty predicate`);
        continue;
      }

      const quoted = tableName.replace(/`/g, '');
      const [countRows] = await conn.execute(`SELECT COUNT(*) AS n FROM \`${quoted}\` WHERE ${where}`, args);
      const n = Number(countRows[0]?.n) || 0;
      console.log(`[${tableName}] rows matching: ${n}`);
      if (execute && n > 0) {
        const [del] = await conn.execute(`DELETE FROM \`${quoted}\` WHERE ${where}`, args);
        console.log(`[${tableName}] deleted:`, del.affectedRows);
      }
    }
  } finally {
    await conn.end();
  }

  if (!execute) {
    console.log('\nNo rows deleted. Re-run with --execute to apply DELETE.');
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
