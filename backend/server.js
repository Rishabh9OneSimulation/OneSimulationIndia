const express = require('express');
const cors = require('cors');
const multer = require('multer');
const mysql = require('mysql2/promise');
const nodemailer = require('nodemailer');
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
require('dotenv').config();

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const allowedOrigins = (
  process.env.ALLOWED_ORIGINS ||
  'http://127.0.0.1:5174,http://127.0.0.1:5175,http://localhost:5173,http://localhost:5174,http://localhost:5175'
)
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

const uploadsRoot = path.join(__dirname, 'uploads');
const resumesDir = path.join(uploadsRoot, 'resumes');

fs.mkdirSync(resumesDir, { recursive: true });

app.use(
  cors({
    origin(origin, callback) {
      // Allow server-to-server/non-browser requests (no Origin header)
      if (!origin) {
        return callback(null, true);
      }
      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error(`CORS blocked for origin: ${origin}`));
    },
    credentials: true,
  })
);
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
app.use('/api/admin', (_req, res, next) => {
  res.setHeader('Cache-Control', 'no-store');
  next();
});
app.use('/uploads', express.static(uploadsRoot));

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, resumesDir),
  filename: (_req, file, cb) => {
    const safeName = file.originalname.replace(/[^\w.\-() ]/g, '_');
    cb(null, `${Date.now()}_${safeName}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 },
});

function makeOrderId(prefix = 'ORD') {
  return `${prefix}_${Date.now()}_${crypto.randomBytes(3).toString('hex')}`;
}

function hasUsableRazorpayKey() {
  const key = (process.env.RAZORPAY_KEY_ID || '').trim();
  if (!key) return false;
  if (key === 'rzp_test_dummy_key_id') return false;
  return /^rzp_(test|live)_/.test(key);
}

function isBullsEyeProductName(productName) {
  return /bull/i.test(productName || '');
}

function isBravaProductName(productName) {
  const n = String(productName || '');
  if (/brava|b\.r\.e\.v/i.test(n)) return true;
  return n.trim().toUpperCase() === 'B.R.E.V.A';
}

/** Same check as POST /api/payment/verify — ensures we only persist after a valid Razorpay signature. */
function verifyRazorpayPaymentSignature(payment) {
  const secret = (process.env.RAZORPAY_KEY_SECRET || '').trim();
  if (!secret) return false;
  const {
    razorpay_order_id: orderId,
    razorpay_payment_id: paymentId,
    razorpay_signature: signature,
  } = payment || {};
  if (!orderId || !paymentId || !signature) return false;
  const expected = crypto.createHmac('sha256', secret).update(`${orderId}|${paymentId}`).digest('hex');
  return expected === signature;
}

// Cache the nodemailer transporter — creating it on every email call is fine
// but wasteful. Reusing the same transporter also keeps the SMTP connection
// pool alive across sends.
let _mailer = null;
let _mailerConfigSig = null;
function buildMailer() {
  const provider = String(process.env.EMAIL_PROVIDER || '').trim().toLowerCase();
  const useCustom = provider === 'custom';
  const host = useCustom
    ? process.env.SMTP_HOST
    : process.env.BREVO_SMTP_HOST || process.env.SMTP_HOST;
  const port = Number(
    useCustom ? process.env.SMTP_PORT : process.env.BREVO_SMTP_PORT || process.env.SMTP_PORT
  ) || 587;
  const user = useCustom
    ? process.env.SMTP_USER
    : process.env.BREVO_SMTP_USER || process.env.BREVO_SMTP_LOGIN || process.env.SMTP_USER;
  const pass = useCustom
    ? process.env.SMTP_PASS
    : process.env.BREVO_SMTP_PASS || process.env.BREVO_SMTP_KEY || process.env.SMTP_PASS;
  const secure =
    String(process.env.SMTP_SECURE || '').trim().toLowerCase() === 'true' || port === 465;
  if (!host || !user || !pass) {
    return null;
  }
  const sig = `${host}|${port}|${user}|${secure}`;
  if (_mailer && _mailerConfigSig === sig) return _mailer;
  _mailer = nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
    pool: true,
    maxConnections: 3,
    maxMessages: 100,
  });
  _mailerConfigSig = sig;
  return _mailer;
}

/**
 * One-time SMTP credential check at boot. Tells us upfront whether the
 * configured SMTP creds actually work, instead of failing silently per send.
 */
async function verifyMailerOnStartup() {
  const transporter = buildMailer();
  if (!transporter) return;
  try {
    await transporter.verify();
    console.log('[email] SMTP credentials verified — emails should send.');
  } catch (err) {
    console.error('[email] SMTP credential check FAILED:', err.message);
    console.error(
      '[email]   Host/user/pass in backend/.env may be wrong, or the SMTP host is unreachable.'
    );
  }
}

function getTeamInbox() {
  return (process.env.ORDER_TEAM_EMAIL || process.env.TEAM_INBOX_EMAIL || 'services@onesimulation.co.in').trim();
}

function getEmailFrom() {
  return (process.env.EMAIL_FROM || 'ONE Simulation <services@onesimulation.co.in>').trim();
}

function isValidEmail(s) {
  return typeof s === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s.trim());
}

function isValidContactNumber(s) {
  return typeof s === 'string' && /^[6-9]\d{9}$/.test(s.trim());
}

function isValidHumanText(s, min = 2) {
  if (typeof s !== 'string') return false;
  const v = s.trim();
  if (v.length < min) return false;
  return /^[a-zA-Z][a-zA-Z\s'.-]*$/.test(v);
}

function escapeHtml(s) {
  if (s == null || s === '') return '—';
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/\n/g, '<br/>');
}

const BRAND_SITE = (process.env.PUBLIC_SITE_URL || 'https://onesimulation.co.in').replace(/\/$/, '');

/** Professional HTML layout — works in Gmail, Apple Mail, most clients. */
function buildOfficialEmailHtml({
  preheader,
  headline,
  greetingName,
  introParagraphs,
  detailRows,
  badge,
  footerExtraHtml,
}) {
  const safeIntro = (introParagraphs || [])
    .filter(Boolean)
    .map(
      (p) =>
        `<p style="margin:0 0 16px;color:#334155;font-size:15px;line-height:1.6;">${escapeHtml(p)}</p>`
    )
    .join('');
  const rowsHtml = (detailRows || [])
    .map(
      (r) => `
    <tr>
      <td style="padding:12px 16px;border-bottom:1px solid #e8ecf1;color:#64748b;font-size:13px;width:38%;vertical-align:top;font-weight:600;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">${escapeHtml(r.label)}</td>
      <td style="padding:12px 16px;border-bottom:1px solid #e8ecf1;color:#0f172a;font-size:14px;vertical-align:top;line-height:1.5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">${escapeHtml(r.value)}</td>
    </tr>`
    )
    .join('');
  const badgeHtml = badge
    ? `<div style="margin-top:10px;font-size:11px;color:rgba(255,255,255,0.95);text-transform:uppercase;letter-spacing:0.14em;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">${escapeHtml(badge)}</div>`
    : '';
  const greetingHtml = greetingName
    ? `<p style="margin:0 0 20px;color:#334155;font-size:15px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">Dear <strong style="color:#0f172a;">${escapeHtml(greetingName)}</strong>,</p>`
    : '';
  const footExtra =
    footerExtraHtml ||
    `<p style="margin:24px 0 0;color:#64748b;font-size:13px;line-height:1.6;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">Questions? Write to us at <a href="mailto:services@onesimulation.co.in" style="color:#0891b2;text-decoration:none;font-weight:600;">services@onesimulation.co.in</a> or visit <a href="${BRAND_SITE}" style="color:#0891b2;text-decoration:none;font-weight:600;">onesimulation.co.in</a>.</p><p style="margin:12px 0 0;color:#94a3b8;font-size:12px;">This is an automated message from ONE Simulation.</p>`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <title>${escapeHtml(headline)}</title>
</head>
<body style="margin:0;padding:0;background-color:#eef2f6;-webkit-font-smoothing:antialiased;">
  <span style="display:none!important;visibility:hidden;opacity:0;color:transparent;height:0;width:0;">${escapeHtml(preheader || headline)}</span>
  <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="background-color:#eef2f6;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="max-width:600px;background-color:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e2e8f0;box-shadow:0 10px 40px rgba(15,23,42,0.06);">
          <tr>
            <td style="background-color:#01c2cc;background-image:linear-gradient(135deg,#01c2cc 0%,#6366f1 55%,#7a2de7 100%);padding:32px 36px;">
              <div style="font-family:Georgia,'Times New Roman',serif;font-size:24px;font-weight:700;color:#ffffff;letter-spacing:0.03em;">ONE Simulation</div>
              ${badgeHtml}
            </td>
          </tr>
          <tr>
            <td style="padding:36px 36px 28px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
              <h1 style="margin:0 0 4px;font-size:22px;line-height:1.3;color:#0f172a;font-weight:700;">${escapeHtml(headline)}</h1>
              <div style="height:3px;width:48px;background:linear-gradient(90deg,#01c280,#7a2de7);border-radius:2px;margin:16px 0 20px;"></div>
              ${greetingHtml}
              ${safeIntro}
              <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border:1px solid #e2e8f0;border-radius:10px;overflow:hidden;margin-top:8px;">${rowsHtml}</table>
              ${footExtra}
            </td>
          </tr>
          <tr>
            <td style="background-color:#f8fafc;padding:22px 36px;border-top:1px solid #e2e8f0;">
              <p style="margin:0;font-size:12px;color:#94a3b8;text-align:center;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">© ${new Date().getFullYear()} ONE Simulation · Precision medical simulation</p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function plainTextFromEmailParts({ headline, greetingName, introParagraphs, detailRows }) {
  const bits = [
    'ONE Simulation',
    '',
    headline,
    '────────────────────────',
    greetingName ? `Dear ${greetingName},` : '',
    '',
    ...(introParagraphs || []).filter(Boolean),
    '',
    'Details:',
    ...(detailRows || []).map((r) => `  • ${r.label}: ${r.value}`),
    '',
    `© ${new Date().getFullYear()} ONE Simulation`,
    `Website: ${BRAND_SITE}`,
    'Support: services@onesimulation.co.in',
  ];
  return bits.filter((l) => l !== '').join('\n');
}

/**
 * Customer + team notification. Pass HTML for polished layout; text is always included for accessibility.
 */
async function sendCustomerAndTeamMail({
  customerEmail,
  subject,
  customerText,
  customerHtml,
  teamSubject,
  teamText,
  teamHtml,
  teamAttachments,
}) {
  const transporter = buildMailer();
  if (!transporter) {
    console.warn('Email config missing. Set BREVO_SMTP_HOST + BREVO_SMTP_USER + BREVO_SMTP_PASS (or SMTP_*).');
    return { sent: false, reason: 'missing_email_config' };
  }
  if (!isValidEmail(customerEmail)) {
    return { sent: false, reason: 'invalid_customer_email' };
  }
  const from = getEmailFrom();
  const teamEmail = getTeamInbox();
  const teamSubj = teamSubject || `[Team] ${subject}`;
  try {
    const teamOpts = {
      from,
      to: teamEmail,
      subject: teamSubj,
      text: teamText,
      ...(teamHtml ? { html: teamHtml } : {}),
    };
    if (teamAttachments && teamAttachments.length > 0) {
      teamOpts.attachments = teamAttachments;
    }
    const [customerInfo, teamInfo] = await Promise.all([
      transporter.sendMail({
        from,
        to: customerEmail.trim(),
        subject,
        text: customerText,
        ...(customerHtml ? { html: customerHtml } : {}),
      }),
      transporter.sendMail(teamOpts),
    ]);
    console.log(
      `[email] Sent → customer=${customerEmail} (${customerInfo.messageId}) ` +
      `team=${teamEmail} (${teamInfo.messageId})`
    );
    return { sent: true };
  } catch (err) {
    console.error('[email] sendCustomerAndTeamMail failed:', err.message);
    if (err.response) console.error('[email]   SMTP response:', err.response);
    return { sent: false, reason: 'send_failed', error: err.message };
  }
}

async function sendOrderSuccessEmails(payload, dbOrderId) {
  const subject = `Order confirmed · ${payload.productName} · #${dbOrderId}`;
  const paidInFull =
    Number(payload.advancePercent) >= 100 ||
    (Number.isFinite(Number(payload.remainingAmount)) && Number(payload.remainingAmount) === 0);
  const detailRows = [
    { label: 'Confirmation reference', value: String(dbOrderId) },
    { label: 'Product', value: payload.productName },
    { label: 'Customer', value: payload.name },
    { label: 'Email', value: payload.email },
    { label: 'Contact', value: payload.contactNumber },
    { label: 'Location', value: payload.location },
    { label: 'Institution', value: payload.institution },
    { label: 'Delivery address', value: payload.deliveryAddress },
    { label: 'Total amount (₹)', value: String(payload.totalAmount ?? '—') },
    {
      label: paidInFull ? 'Amount paid (₹)' : 'Advance paid (₹)',
      value: String(payload.advanceAmount ?? '—'),
    },
    { label: 'Balance due (₹)', value: String(payload.remainingAmount ?? '—') },
    { label: 'Razorpay payment ID', value: payload.payment?.razorpay_payment_id || '—' },
    { label: 'Razorpay order ID', value: payload.payment?.razorpay_order_id || '—' },
    { label: 'Notes', value: payload.message || '—' },
  ];
  const customerIntro = paidInFull
    ? [
      'We are pleased to confirm that we have successfully received your order and payment in full.',
      'Our team will contact you shortly to coordinate delivery, installation, and training timelines.',
    ]
    : [
      'We are pleased to confirm that we have successfully received your order and advance payment.',
      'Our team will contact you shortly to coordinate delivery, installation, and training timelines.',
    ];
  const teamIntro = ['A new paid order has been recorded in the system. Please process the next steps.'];
  const customerHtml = buildOfficialEmailHtml({
    preheader: `Your ${payload.productName} order is confirmed.`,
    headline: 'Order confirmation',
    greetingName: payload.name,
    introParagraphs: customerIntro,
    detailRows,
    badge: 'Confirmation',
  });
  const teamHtml = buildOfficialEmailHtml({
    preheader: `New paid order #${dbOrderId}`,
    headline: `New paid order · #${dbOrderId}`,
    greetingName: null,
    introParagraphs: teamIntro,
    detailRows,
    badge: 'Internal · Sales',
    footerExtraHtml:
      '<p style="margin:24px 0 0;color:#64748b;font-size:13px;">Internal use only. Do not forward customer payment details outside authorised channels.</p>',
  });
  return sendCustomerAndTeamMail({
    customerEmail: payload.email,
    subject,
    customerText: plainTextFromEmailParts({
      headline: 'ORDER CONFIRMED',
      greetingName: payload.name,
      introParagraphs: customerIntro,
      detailRows,
    }),
    customerHtml,
    teamSubject: `[Team] Paid order · ${payload.productName} · #${dbOrderId}`,
    teamText: plainTextFromEmailParts({
      headline: 'NEW PAID ORDER',
      greetingName: null,
      introParagraphs: teamIntro,
      detailRows,
    }),
    teamHtml,
  });
}

function productOrderDetailRows(reqBody, dbOrderId, extra = []) {
  return [
    { label: 'Database reference', value: String(dbOrderId) },
    { label: 'Product', value: reqBody.productName },
    { label: 'Name', value: reqBody.name },
    { label: 'Email', value: reqBody.email },
    { label: 'Contact', value: reqBody.contactNumber },
    { label: 'Location', value: reqBody.location },
    { label: 'Institution', value: reqBody.institution },
    { label: 'Delivery address', value: reqBody.deliveryAddress },
    { label: 'Message', value: reqBody.message || '—' },
    ...extra,
  ];
}

async function testDatabaseConnection() {
  const required = ['DB_HOST', 'DB_USER', 'DB_NAME', 'DB_PORT'];
  const missing = required.filter((key) => !process.env[key]);
  if (missing.length > 0) {
    console.warn(`Database config missing (${missing.join(', ')}). Skipping DB connect check.`);
    return;
  }

  try {
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME,
      port: Number(process.env.DB_PORT) || 3306,
      connectTimeout: 10000,
    });
    await connection.ping();
    await connection.end();
    console.log('Database connected successfully');
  } catch (error) {
    console.error('Database connection failed:', error.message);
  }
}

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

// Shared connection pool for hot-path queries. The remote DB at DB_HOST takes
// ~1-3s per fresh TCP+auth handshake; pooling reuses connections so subsequent
// queries are near-instant. ensureXxxTable() helpers and ad-hoc scripts can
// still use mysql.createConnection if they prefer one-shot lifecycles.
let _mysqlPool = null;
function getMysqlPool() {
  if (_mysqlPool) return _mysqlPool;
  if (!process.env.DB_HOST || !process.env.DB_USER || !process.env.DB_NAME) {
    return null;
  }
  _mysqlPool = mysql.createPool({
    ...getMysqlConfig(),
    waitForConnections: true,
    connectionLimit: 8,
    queueLimit: 0,
    enableKeepAlive: true,
    keepAliveInitialDelay: 30_000,
  });
  return _mysqlPool;
}

/** Allowlisted table name for dynamic INSERT helpers. */
function sanitizeSqlIdentifier(name) {
  const s = String(name || '');
  if (!/^[a-zA-Z0-9_]+$/.test(s)) return null;
  return s;
}

async function ensureAnalyticsTables() {
  if (!process.env.DB_HOST || !process.env.DB_USER || !process.env.DB_NAME) {
    console.warn('[analytics] DB env missing — table analytics_page_views not created.');
    return;
  }
  let connection;
  try {
    connection = await mysql.createConnection(getMysqlConfig());
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS analytics_page_views (
        id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
        view_uuid VARCHAR(36) NOT NULL,
        session_id VARCHAR(64) NOT NULL,
        visitor_id VARCHAR(64) NOT NULL,
        path VARCHAR(768) NOT NULL,
        page_title VARCHAR(512) NULL,
        referrer VARCHAR(2048) NULL,
        entry_referrer VARCHAR(2048) NULL,
        utm_source VARCHAR(255) NULL,
        utm_medium VARCHAR(255) NULL,
        utm_campaign VARCHAR(255) NULL,
        user_agent VARCHAR(512) NULL,
        started_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
        duration_ms INT UNSIGNED NULL,
        UNIQUE KEY uk_view_uuid (view_uuid),
        KEY idx_session (session_id),
        KEY idx_started (started_at),
        KEY idx_visitor (visitor_id),
        KEY idx_path (path(191))
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);
    console.log('[analytics] Table analytics_page_views ready');
  } catch (e) {
    console.error('[analytics] Failed to ensure table:', e.message);
  } finally {
    if (connection) await connection.end();
  }
}

async function ensureDemoRequestsTable() {
  if (!process.env.DB_HOST || !process.env.DB_USER || !process.env.DB_NAME) {
    console.warn('[demo] DB env missing — demo_requests not ensured.');
    return;
  }
  let connection;
  try {
    connection = await mysql.createConnection(getMysqlConfig());
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS demo_requests (
        id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NULL,
        email VARCHAR(255) NOT NULL,
        contact_number VARCHAR(64) NULL,
        location VARCHAR(255) NULL,
        message TEXT NULL,
        organization VARCHAR(255) NULL,
        product VARCHAR(255) NULL,
        designation VARCHAR(255) NULL,
        inquiry_date DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
        followed_up_date DATETIME NULL,
        inquiry_status VARCHAR(64) NOT NULL DEFAULT 'pending',
        ip_address VARCHAR(64) NULL,
        user_agent VARCHAR(512) NULL,
        KEY idx_demo_email (email),
        KEY idx_demo_inquiry (inquiry_date)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);
    console.log('[demo] Table demo_requests ready');
  } catch (e) {
    console.error('[demo] Failed to ensure demo_requests:', e.message);
  } finally {
    if (connection) await connection.end();
  }
}

async function ensurePartnerInquiriesTable() {
  if (!process.env.DB_HOST || !process.env.DB_USER || !process.env.DB_NAME) {
    console.warn('[partner] DB env missing — partner_inquiries not ensured.');
    return;
  }
  let connection;
  try {
    connection = await mysql.createConnection(getMysqlConfig());
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS partner_inquiries (
        id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NULL,
        email VARCHAR(255) NOT NULL,
        contact_number VARCHAR(64) NULL,
        organization VARCHAR(255) NULL,
        designation VARCHAR(255) NULL,
        partner_type VARCHAR(128) NULL,
        location VARCHAR(255) NULL,
        message TEXT NULL,
        inquiry_date DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
        followed_up_date DATETIME NULL,
        inquiry_status VARCHAR(64) NOT NULL DEFAULT 'pending',
        ip_address VARCHAR(64) NULL,
        user_agent VARCHAR(512) NULL,
        KEY idx_partner_email (email),
        KEY idx_partner_inquiry (inquiry_date)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);
    console.log('[partner] Table partner_inquiries ready');
  } catch (e) {
    console.error('[partner] Failed to ensure partner_inquiries:', e.message);
  } finally {
    if (connection) await connection.end();
  }
}

async function ensureBrochureDownloadsTable() {
  if (!process.env.DB_HOST || !process.env.DB_USER || !process.env.DB_NAME) {
    console.warn('[brochure] DB env missing — brochure_downloads not ensured.');
    return;
  }
  let connection;
  try {
    connection = await mysql.createConnection(getMysqlConfig());
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS brochure_downloads (
        id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
        product_name VARCHAR(255) NULL,
        name VARCHAR(255) NULL,
        email VARCHAR(255) NOT NULL,
        contact_number VARCHAR(64) NULL,
        location VARCHAR(255) NULL,
        institution VARCHAR(255) NULL,
        accept_terms TINYINT(1) NOT NULL DEFAULT 0,
        inquiry_date DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
        followed_up_date DATETIME NULL,
        inquiry_status VARCHAR(64) NOT NULL DEFAULT 'pending',
        ip_address VARCHAR(64) NULL,
        user_agent VARCHAR(512) NULL,
        KEY idx_brochure_email (email),
        KEY idx_brochure_inquiry (inquiry_date)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);
    console.log('[brochure] Table brochure_downloads ready');
  } catch (e) {
    console.error('[brochure] Failed to ensure brochure_downloads:', e.message);
  } finally {
    if (connection) await connection.end();
  }
}

async function ensureCareerApplicationsTable() {
  if (!process.env.DB_HOST || !process.env.DB_USER || !process.env.DB_NAME) {
    console.warn('[career] DB env missing — career_applications not ensured.');
    return;
  }
  let connection;
  try {
    connection = await mysql.createConnection(getMysqlConfig());
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS career_applications (
        id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
        position VARCHAR(255) NULL,
        name VARCHAR(255) NULL,
        email VARCHAR(255) NOT NULL,
        resume_filename VARCHAR(512) NULL,
        resume_original_name VARCHAR(512) NULL,
        resume_path VARCHAR(1024) NULL,
        resume_size INT UNSIGNED NULL,
        resume_mimetype VARCHAR(128) NULL,
        inquiry_date DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
        followed_up_date DATETIME NULL,
        inquiry_status VARCHAR(64) NOT NULL DEFAULT 'pending',
        ip_address VARCHAR(64) NULL,
        user_agent VARCHAR(512) NULL,
        KEY idx_career_email (email),
        KEY idx_career_inquiry (inquiry_date)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);
    console.log('[career] Table career_applications ready');
  } catch (e) {
    console.error('[career] Failed to ensure career_applications:', e.message);
  } finally {
    if (connection) await connection.end();
  }
}

async function ensureCouponsTable() {
  if (!process.env.DB_HOST || !process.env.DB_USER || !process.env.DB_NAME) {
    console.warn('[coupons] DB env missing — coupons table not ensured.');
    return;
  }
  let connection;
  try {
    connection = await mysql.createConnection(getMysqlConfig());
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS coupons (
        id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
        code VARCHAR(64) NOT NULL,
        label VARCHAR(255) NOT NULL,
        discount_percent DECIMAL(5,2) NOT NULL,
        is_active TINYINT(1) NOT NULL DEFAULT 1,
        is_public TINYINT(1) NOT NULL DEFAULT 1,
        product_scope VARCHAR(64) NOT NULL DEFAULT 'all',
        applies_to VARCHAR(16) NOT NULL DEFAULT 'full',
        min_order_amount INT UNSIGNED NULL,
        valid_from DATETIME NULL,
        valid_until DATETIME NULL,
        usage_limit INT UNSIGNED NULL,
        usage_count INT UNSIGNED NOT NULL DEFAULT 0,
        notes TEXT NULL,
        created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        UNIQUE KEY uq_coupons_code (code),
        KEY idx_coupons_active (is_active),
        KEY idx_coupons_public (is_public),
        KEY idx_coupons_scope (product_scope)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);

    // Seed a default BULLSEYE10 coupon ONLY when the table is completely empty —
    // i.e. on a brand-new install. Once any coupon row exists (including a
    // manually deleted/renamed seed), we never re-seed. This way admins can
    // freely delete or rename coupons via SQL without them coming back on
    // the next backend restart.
    const [countRows] = await connection.execute('SELECT COUNT(*) AS n FROM coupons');
    const existingCount = Number(countRows?.[0]?.n || 0);
    if (existingCount === 0) {
      await connection.execute(
        `INSERT INTO coupons
          (code, label, discount_percent, is_active, is_public, product_scope, applies_to, notes)
         VALUES
          (?, ?, ?, 1, 1, ?, ?, ?)`,
        [
          'BULLSEYE10',
          'Bulls Eye Launch Offer – 10% off',
          10.0,
          'bulls_eye',
          'full',
          'Auto-seeded default coupon. Edit or delete freely via SQL.',
        ]
      );
      console.log('[coupons] Seeded default BULLSEYE10 row (table was empty)');
    }

    // Seed default EARLYBIRD coupon if it does not exist
    const [ebRows] = await connection.execute('SELECT COUNT(*) AS n FROM coupons WHERE code = ?', ['EARLYBIRD']);
    const ebExists = Number(ebRows?.[0]?.n || 0) > 0;
    if (!ebExists) {
      await connection.execute(
        `INSERT INTO coupons
          (code, label, discount_percent, is_active, is_public, product_scope, applies_to, notes)
         VALUES
          (?, ?, ?, 1, 1, ?, ?, ?)`,
        [
          'EARLYBIRD',
          'Brava Launch Offer – 50% off',
          50.0,
          'brava',
          'full',
          'Auto-seeded default coupon for Brava. Edit or delete freely via SQL.',
        ]
      );
      console.log('[coupons] Seeded default EARLYBIRD row');
    }

    console.log('[coupons] Table coupons ready');
  } catch (e) {
    console.error('[coupons] Failed to ensure coupons table:', e.message);
  } finally {
    if (connection) await connection.end();
  }
}

// In-memory cache for the entire coupons table.
// Each request pays a fresh TCP+TLS handshake to MySQL, which on a remote DB
// can cost 0.5–2s. Since admin coupon changes are rare, we cache the full
// table briefly so /api/coupons/public and /api/coupons/validate are
// effectively zero-latency for the duration of the TTL.
const COUPON_CACHE_TTL_MS = 60 * 1000;
const couponCache = { rows: null, expiresAt: 0 };

async function getAllCouponsCached(force = false) {
  const now = Date.now();
  if (!force && couponCache.rows && now < couponCache.expiresAt) {
    return couponCache.rows;
  }
  const pool = getMysqlPool();
  if (!pool) return couponCache.rows || [];
  try {
    const [rows] = await pool.execute(
      `SELECT id, code, label, discount_percent, is_active, is_public,
              product_scope, applies_to, min_order_amount,
              valid_from, valid_until, usage_limit, usage_count
       FROM coupons`
    );
    couponCache.rows = rows;
    couponCache.expiresAt = now + COUPON_CACHE_TTL_MS;
    return rows;
  } catch (err) {
    console.warn('[coupons] cache refresh failed:', err.message);
    return couponCache.rows || [];
  }
}

function invalidateCouponCache() {
  couponCache.rows = null;
  couponCache.expiresAt = 0;
}

async function ensureBullsEyeOrdersCouponColumns() {
  if (!process.env.DB_HOST || !process.env.DB_USER || !process.env.DB_NAME) {
    return;
  }
  const alters = [
    `ALTER TABLE bulls_eye_confirmed_orders
      ADD COLUMN coupon_code VARCHAR(64) NULL AFTER remaining_amount_rupees`,
    `ALTER TABLE bulls_eye_confirmed_orders
      ADD COLUMN coupon_percent DECIMAL(5,2) NULL AFTER coupon_code`,
    `ALTER TABLE bulls_eye_confirmed_orders
      ADD COLUMN discount_amount_rupees INT UNSIGNED NULL AFTER coupon_percent`,
    `ALTER TABLE bulls_eye_confirmed_orders
      ADD COLUMN original_amount_rupees INT UNSIGNED NULL AFTER discount_amount_rupees`,
  ];
  let connection;
  try {
    connection = await mysql.createConnection(getMysqlConfig());
    for (const sql of alters) {
      try {
        await connection.execute(sql);
      } catch (err) {
        // ER_DUP_FIELDNAME (1060): column already exists — safe to ignore.
        // ER_NO_SUCH_TABLE (1146): table doesn't exist yet — skip (created via SQL file separately).
        if (err && (err.errno === 1060 || err.errno === 1146)) continue;
        throw err;
      }
    }
    console.log('[coupons] bulls_eye_confirmed_orders coupon columns ensured');
  } catch (e) {
    console.error('[coupons] Failed to ensure coupon columns on bulls_eye_confirmed_orders:', e.message);
  } finally {
    if (connection) await connection.end();
  }
}

async function ensureBravaConfirmedOrdersTable() {
  if (!process.env.DB_HOST || !process.env.DB_USER || !process.env.DB_NAME) {
    console.warn('[brava] DB env missing — brava_confirmed_orders not ensured.');
    return;
  }
  let connection;
  try {
    connection = await mysql.createConnection(getMysqlConfig());
    await connection.execute(`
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
        draft_reference VARCHAR(128) NULL,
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
    `);
    console.log('[brava] Table brava_confirmed_orders ready');
  } catch (e) {
    console.error('[brava] Failed to ensure brava_confirmed_orders:', e.message);
  } finally {
    if (connection) await connection.end();
  }
}

async function ensureBravaOrdersCouponColumns() {
  if (!process.env.DB_HOST || !process.env.DB_USER || !process.env.DB_NAME) {
    return;
  }
  const alters = [
    `ALTER TABLE brava_confirmed_orders
      ADD COLUMN coupon_code VARCHAR(64) NULL AFTER remaining_amount_rupees`,
    `ALTER TABLE brava_confirmed_orders
      ADD COLUMN coupon_percent DECIMAL(5,2) NULL AFTER coupon_code`,
    `ALTER TABLE brava_confirmed_orders
      ADD COLUMN discount_amount_rupees INT UNSIGNED NULL AFTER coupon_percent`,
    `ALTER TABLE brava_confirmed_orders
      ADD COLUMN original_amount_rupees INT UNSIGNED NULL AFTER discount_amount_rupees`,
  ];
  let connection;
  try {
    connection = await mysql.createConnection(getMysqlConfig());
    for (const sql of alters) {
      try {
        await connection.execute(sql);
      } catch (err) {
        if (err && (err.errno === 1060 || err.errno === 1146)) continue;
        throw err;
      }
    }
    console.log('[brava] brava_confirmed_orders coupon columns ensured');
  } catch (e) {
    console.error('[brava] Failed to ensure coupon columns on brava_confirmed_orders:', e.message);
  } finally {
    if (connection) await connection.end();
  }
}

/** Re-validate coupon on paid order submit; mutates body in place. */
async function revalidateOrderCouponOnBody(body, productScope) {
  if (!body.couponCode) return;
  const payModeForCoupon = Number(body.advancePercent) >= 100 ? 'full' : 'deposit';
  const original = Number(body.originalAmount);
  const lookup = await lookupActiveCoupon({
    code: body.couponCode,
    productScope,
    orderAmount: Number.isFinite(original) ? original : undefined,
    payMode: payModeForCoupon,
  });
  if (!lookup.ok) {
    console.warn(
      '[coupons] Stripping invalid coupon from confirmed order:',
      body.couponCode,
      lookup.reason
    );
    body.couponCode = null;
    body.couponPercent = 0;
    body.discountAmount = 0;
    body.originalAmount = Number(body.totalAmount);
    return;
  }
  const expectedDiscount =
    Number.isFinite(original) ? Math.round((original * lookup.coupon.percent) / 100) : null;
  const claimedDiscount = Number(body.discountAmount);
  if (
    expectedDiscount != null &&
    Number.isFinite(claimedDiscount) &&
    Math.abs(expectedDiscount - claimedDiscount) > 1
  ) {
    console.warn(
      '[coupons] Coupon discount mismatch — correcting from',
      claimedDiscount,
      'to',
      expectedDiscount
    );
    body.discountAmount = expectedDiscount;
  }
  body.couponCode = lookup.coupon.code;
  body.couponPercent = lookup.coupon.percent;
}

/**
 * Validate a coupon against the live `coupons` row.
 * Returns { ok: true, coupon } when usable, otherwise { ok: false, reason, message }.
 * `orderAmount` is in rupees.
 */
async function lookupActiveCoupon({ code, productScope, orderAmount, payMode }) {
  const normalized = String(code || '').trim().toUpperCase();
  if (!normalized) {
    return { ok: false, reason: 'empty', message: 'Please enter a coupon code.' };
  }
  if (!process.env.DB_HOST || !process.env.DB_USER || !process.env.DB_NAME) {
    return { ok: false, reason: 'db_unavailable', message: 'Coupon service unavailable.' };
  }

  try {
    const all = await getAllCouponsCached();
    const row = all.find((r) => String(r.code).toUpperCase() === normalized);

    if (!row) {
      return { ok: false, reason: 'not_found', message: 'Invalid coupon code.' };
    }

    if (!row.is_active) {
      return { ok: false, reason: 'inactive', message: 'This coupon is no longer active.' };
    }

    const scope = String(row.product_scope || 'all').toLowerCase();
    const requestedScope = String(productScope || 'all').toLowerCase();
    if (scope !== 'all' && scope !== requestedScope) {
      return {
        ok: false,
        reason: 'scope_mismatch',
        message: 'This coupon is not valid for this product.',
      };
    }

    const now = new Date();
    if (row.valid_from && new Date(row.valid_from) > now) {
      return { ok: false, reason: 'not_yet_valid', message: 'This coupon is not active yet.' };
    }
    if (row.valid_until && new Date(row.valid_until) < now) {
      return { ok: false, reason: 'expired', message: 'This coupon has expired.' };
    }

    if (row.usage_limit != null && Number(row.usage_count) >= Number(row.usage_limit)) {
      return { ok: false, reason: 'usage_limit', message: 'This coupon is fully redeemed.' };
    }

    if (row.min_order_amount != null && orderAmount != null) {
      const min = Number(row.min_order_amount);
      const amt = Number(orderAmount);
      if (Number.isFinite(min) && Number.isFinite(amt) && amt < min) {
        return {
          ok: false,
          reason: 'min_order',
          message: `Minimum order ₹${min.toLocaleString('en-IN')} required for this coupon.`,
        };
      }
    }

    const appliesTo = String(row.applies_to || 'full').toLowerCase();
    if (payMode && appliesTo !== 'both' && appliesTo !== payMode) {
      return {
        ok: false,
        reason: 'pay_mode_mismatch',
        message:
          appliesTo === 'full'
            ? 'This coupon is valid on full payment only.'
            : 'This coupon is valid on deposit only.',
      };
    }

    return {
      ok: true,
      coupon: {
        id: row.id,
        code: row.code,
        label: row.label,
        percent: Number(row.discount_percent),
        appliesTo,
        productScope: scope,
      },
    };
  } catch (err) {
    console.error('[coupons] lookup error:', err.message);
    return { ok: false, reason: 'error', message: 'Unable to validate coupon. Please try again.' };
  }
}

/** Increment usage_count atomically; safe to call even if the coupon vanished mid-flow. */
async function incrementCouponUsage(code) {
  const normalized = String(code || '').trim().toUpperCase();
  if (!normalized) return;
  const pool = getMysqlPool();
  if (!pool) return;
  try {
    await pool.execute(
      `UPDATE coupons SET usage_count = usage_count + 1 WHERE code = ?`,
      [normalized]
    );
  } catch (err) {
    console.warn('[coupons] failed to increment usage_count for', normalized, err.message);
  }
}

async function ensureMeeraEnquiryFormTable() {
  if (!process.env.DB_HOST || !process.env.DB_USER || !process.env.DB_NAME) {
    console.warn('[meera] DB env missing — meera_enquiry_form not ensured.');
    return;
  }
  let connection;
  try {
    connection = await mysql.createConnection(getMysqlConfig());
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS meera_enquiry_form (
        id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NULL,
        email VARCHAR(255) NOT NULL,
        contact_number VARCHAR(64) NULL,
        organization VARCHAR(255) NULL,
        location VARCHAR(255) NULL,
        message TEXT NULL,
        product VARCHAR(255) NULL,
        inquiry_date DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
        followed_up_date DATETIME NULL,
        inquiry_status VARCHAR(64) NOT NULL DEFAULT 'pending',
        ip_address VARCHAR(64) NULL,
        user_agent VARCHAR(512) NULL,
        KEY idx_meera_email (email),
        KEY idx_meera_inquiry (inquiry_date)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);
    console.log('[meera] Table meera_enquiry_form ready');
  } catch (e) {
    console.error('[meera] Failed to ensure meera_enquiry_form:', e.message);
  } finally {
    if (connection) await connection.end();
  }
}

/**
 * Insert one row into a lead/inquiry table; column names resolved via INFORMATION_SCHEMA.
 */
async function persistDynamicLead(req, body, tableName, build) {
  if (!process.env.DB_HOST || !process.env.DB_USER || !process.env.DB_NAME) {
    return { saved: false, reason: 'db_not_configured' };
  }
  const safeTable = sanitizeSqlIdentifier(tableName);
  if (!safeTable) {
    return { saved: false, reason: 'invalid_table' };
  }

  let connection;
  try {
    connection = await mysql.createConnection(getMysqlConfig());
    const [[exists]] = await connection.execute(
      `SELECT 1 AS ok FROM INFORMATION_SCHEMA.TABLES
       WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = ? AND TABLE_TYPE = 'BASE TABLE' LIMIT 1`,
      [safeTable]
    );
    if (!exists?.ok) {
      return { saved: false, reason: `no_${safeTable}_table` };
    }

    const [colRows] = await connection.execute(
      `SELECT COLUMN_NAME, EXTRA
       FROM INFORMATION_SCHEMA.COLUMNS
       WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = ?
       ORDER BY ORDINAL_POSITION ASC`,
      [safeTable]
    );
    const colNames = colRows.map((r) => String(r.COLUMN_NAME));
    const norm = (s) =>
      String(s || '')
        .toLowerCase()
        .replace(/\s+/g, '_');
    const metaByNorm = new Map(colNames.map((c) => [norm(c), c]));

    function resolveCol(...candidates) {
      for (const cand of candidates) {
        const c = metaByNorm.get(norm(cand));
        if (c) return c;
      }
      return null;
    }

    const skipAuto = new Set();
    for (const r of colRows) {
      if (String(r.EXTRA || '').toLowerCase().includes('auto_increment')) {
        skipAuto.add(String(r.COLUMN_NAME));
      }
    }

    const data = {};
    const put = (dbCol, val) => {
      if (!dbCol) return;
      if (skipAuto.has(dbCol)) return;
      if (val === undefined || val === null) return;
      const s = String(val).trim();
      if (s === '') return;
      data[dbCol] = s;
    };

    const putNum = (dbCol, val) => {
      if (!dbCol) return;
      if (skipAuto.has(dbCol)) return;
      if (val === undefined || val === null) return;
      const n = Number(val);
      if (!Number.isFinite(n)) return;
      data[dbCol] = n;
    };

    const putTiny = (dbCol, bit) => {
      if (!dbCol) return;
      if (skipAuto.has(dbCol)) return;
      if (bit === undefined || bit === null) return;
      data[dbCol] = bit ? 1 : 0;
    };

    const buildResult = build({ put, putNum, putTiny, resolveCol, body, req, data });
    if (buildResult && buildResult.error) {
      return { saved: false, reason: buildResult.error };
    }

    const ipCol = resolveCol('ip_address', 'ip');
    if (ipCol) {
      const ip = String(req.ip || req.socket?.remoteAddress || '').split(',')[0].trim().slice(0, 64);
      if (ip) data[ipCol] = ip;
    }
    const uaCol = resolveCol('user_agent', 'useragent');
    if (uaCol && req.get('user-agent')) {
      data[uaCol] = String(req.get('user-agent')).slice(0, 512);
    }

    const emailCol = resolveCol('email');
    if (!emailCol || !data[emailCol]) {
      return { saved: false, reason: 'email_column_missing' };
    }

    const statusCol = resolveCol('inquiry_status', 'status');
    if (statusCol && !Object.prototype.hasOwnProperty.call(data, statusCol)) {
      data[statusCol] = 'pending';
    }

    const keys = Object.keys(data).filter((k) => !skipAuto.has(k));
    const columns = [];
    const exprs = [];
    const vals = [];
    for (const k of keys) {
      const safeKey = String(k).replace(/`/g, '');
      columns.push(`\`${safeKey}\``);
      exprs.push('?');
      vals.push(data[k]);
    }
    const inqCol = resolveCol('inquiry_date', 'created_at', 'submitted_at');
    if (inqCol && !Object.prototype.hasOwnProperty.call(data, inqCol)) {
      const safeInq = String(inqCol).replace(/`/g, '');
      columns.push(`\`${safeInq}\``);
      exprs.push('NOW()');
    }

    const sql = `INSERT INTO \`${safeTable}\` (${columns.join(', ')}) VALUES (${exprs.join(', ')})`;
    await connection.execute(sql, vals);
    return { saved: true };
  } catch (e) {
    console.error(`[lead:${safeTable}] DB insert:`, e.message);
    return { saved: false, reason: String(e.message) };
  } finally {
    if (connection) await connection.end();
  }
}

/**
 * Save Book-a-demo form to demo_requests. Maps common column name variants to match existing DBs.
 */
async function persistDemoRequestToDb(req, body) {
  const { name, email, contactNumber, location, message, organization, product } = body || {};
  if (!email || !isValidEmail(email)) {
    return { saved: false, reason: 'invalid_email' };
  }
  return persistDynamicLead(req, body, 'demo_requests', ({ put, resolveCol, data }) => {
    put(resolveCol('name', 'full_name', 'customer_name'), name);
    put(resolveCol('email'), email);
    put(resolveCol('contact_number', 'contactnumber', 'phone', 'mobile'), contactNumber);
    put(resolveCol('location', 'city'), location);
    put(resolveCol('message', 'comments'), message);
    put(resolveCol('organization', 'organisation', 'company'), organization);
    put(resolveCol('product', 'product_name', 'topic'), product);
    const desCol = resolveCol('designation');
    if (desCol && !Object.prototype.hasOwnProperty.call(data, desCol)) {
      data[desCol] = '—';
    }
  });
}

async function persistPartnerInquiryToDb(req, body) {
  const b = body || {};
  if (!b.email || !isValidEmail(b.email)) {
    return { saved: false, reason: 'invalid_email' };
  }
  return persistDynamicLead(req, b, 'partner_inquiries', ({ put, resolveCol }) => {
    put(resolveCol('name', 'full_name', 'customer_name'), b.name);
    put(resolveCol('email'), b.email);
    put(resolveCol('contact_number', 'contactnumber', 'phone', 'mobile'), b.contactNumber);
    put(resolveCol('organization', 'organisation', 'company'), b.organization);
    put(resolveCol('designation'), b.designation);
    put(resolveCol('partner_type', 'partnership_type'), b.partnerType);
    put(resolveCol('location', 'city'), b.location);
    put(resolveCol('message', 'comments'), b.message);
  });
}

async function persistBrochureDownloadToDb(req, body) {
  const b = body || {};
  if (!b.email || !isValidEmail(b.email)) {
    return { saved: false, reason: 'invalid_email' };
  }
  return persistDynamicLead(req, b, 'brochure_downloads', ({ put, putTiny, resolveCol }) => {
    put(resolveCol('product_name', 'product'), b.productName);
    put(resolveCol('name', 'full_name', 'customer_name'), b.name);
    put(resolveCol('email'), b.email);
    put(resolveCol('contact_number', 'contactnumber', 'phone', 'mobile'), b.contactNumber);
    put(resolveCol('location', 'city'), b.location);
    put(resolveCol('institution', 'organisation', 'company'), b.institution);
    if (b.acceptTerms !== undefined && b.acceptTerms !== null) {
      const termsCol = resolveCol('accept_terms', 'terms_accepted');
      if (termsCol) putTiny(termsCol, !!b.acceptTerms);
    }
  });
}

async function persistCareerApplicationToDb(req, body) {
  const b = body || {};
  if (!b.email || !isValidEmail(b.email)) {
    return { saved: false, reason: 'invalid_email' };
  }
  const file = req.file;
  return persistDynamicLead(req, b, 'career_applications', ({ put, putNum, resolveCol }) => {
    put(resolveCol('position', 'job_title', 'role', 'applied_position'), b.position);
    put(resolveCol('name', 'full_name', 'candidate_name', 'applicant_name'), b.name);
    put(resolveCol('email'), b.email);
    if (file) {
      put(resolveCol('resume_filename', 'stored_filename'), file.filename);
      put(resolveCol('resume_original_name', 'original_filename'), file.originalname);
      put(resolveCol('resume_path', 'file_path'), file.path);
      putNum(resolveCol('resume_size', 'file_size'), file.size);
      put(resolveCol('resume_mimetype', 'mimetype', 'file_type'), file.mimetype);
    }
  });
}

async function persistMeeraEnquiryToDb(req, body) {
  const b = body || {};
  if (!b.email || !isValidEmail(b.email)) {
    return { saved: false, reason: 'invalid_email' };
  }
  return persistDynamicLead(req, b, 'meera_enquiry_form', ({ put, resolveCol }) => {
    put(resolveCol('name', 'full_name', 'customer_name'), b.name);
    put(resolveCol('email'), b.email);
    put(resolveCol('contact_number', 'contactnumber', 'phone', 'mobile'), b.contactNumber);
    put(resolveCol('organization', 'organisation', 'company'), b.organization);
    put(resolveCol('location', 'city'), b.location);
    put(resolveCol('message', 'comments'), b.message);
    put(resolveCol('product', 'product_name'), b.product || 'MEERA Simulator');
  });
}

function readAnalyticsSecret(req) {
  const fromHeader = req.get('x-analytics-secret');
  if (fromHeader && String(fromHeader).trim()) return String(fromHeader).trim();
  const q = req.query && req.query.token;
  if (q && String(q).trim()) return String(q).trim();
  return '';
}

function getAdminJwtSecret() {
  return String(process.env.ADMIN_JWT_SECRET || '').trim();
}

/** Max admin JWT lifetime (ms). Env ADMIN_JWT_TTL_MINUTES, default 8h, capped at 24h. */
function getAdminJwtTtlMs() {
  const mins = Number(process.env.ADMIN_JWT_TTL_MINUTES);
  if (Number.isFinite(mins) && mins > 0) {
    return Math.min(Math.floor(mins * 60000), 24 * 60 * 60000);
  }
  return 8 * 60 * 60000;
}

/** In-memory failed login tracking by client key (forwarded IP or socket). */
const adminLoginFailures = new Map();

function getAdminLoginClientKey(req) {
  const xf = String(req.headers['x-forwarded-for'] || '')
    .split(',')[0]
    .trim();
  if (xf) return `xf:${xf}`;
  const ip = req.socket?.remoteAddress || req.ip || '';
  return `ip:${ip || 'unknown'}`;
}

function pruneAdminLoginFailures() {
  const now = Date.now();
  for (const [k, rec] of adminLoginFailures.entries()) {
    if (rec.lockedUntil && rec.lockedUntil <= now) adminLoginFailures.delete(k);
    else if (rec.windowEnd && rec.windowEnd <= now && (!rec.lockedUntil || rec.lockedUntil <= now)) {
      adminLoginFailures.delete(k);
    }
  }
}

function readAdminBearer(req) {
  const auth = req.get('authorization') || '';
  const m = auth.match(/^Bearer\s+(.+)$/i);
  return m ? String(m[1]).trim() : '';
}

function signAdminToken() {
  const secret = getAdminJwtSecret();
  if (!secret) return null;
  const exp = Date.now() + getAdminJwtTtlMs();
  const payload = { role: 'admin', exp, iat: Date.now() };
  const body = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = crypto.createHmac('sha256', secret).update(body).digest('hex');
  return `${body}.${sig}`;
}

function verifyAdminToken(token) {
  const secret = getAdminJwtSecret();
  if (!secret || !token || typeof token !== 'string') return null;
  const lastDot = token.lastIndexOf('.');
  if (lastDot <= 0) return null;
  const body = token.slice(0, lastDot);
  const sig = token.slice(lastDot + 1);
  const expected = crypto.createHmac('sha256', secret).update(body).digest('hex');
  if (sig.length !== expected.length) return null;
  try {
    if (!crypto.timingSafeEqual(Buffer.from(sig, 'utf8'), Buffer.from(expected, 'utf8'))) return null;
  } catch {
    return null;
  }
  try {
    const payload = JSON.parse(Buffer.from(body, 'base64url').toString('utf8'));
    if (!payload.exp || Number(payload.exp) < Date.now()) return null;
    return payload;
  } catch {
    return null;
  }
}

function safeEqualPassword(a, b) {
  const ba = Buffer.from(String(a), 'utf8');
  const bb = Buffer.from(String(b), 'utf8');
  if (ba.length !== bb.length) return false;
  try {
    return crypto.timingSafeEqual(ba, bb);
  } catch {
    return false;
  }
}

function requireAdminAuth(req, res, next) {
  const token = readAdminBearer(req);
  if (!verifyAdminToken(token)) {
    return res.status(401).json({ success: false, message: 'Unauthorized' });
  }
  return next();
}

function authAllowsAnalyticsDashboard(req) {
  const legacy = String(process.env.ANALYTICS_SECRET || '').trim();
  const legacyOk = legacy && readAnalyticsSecret(req) === legacy;
  const jwtOk = Boolean(verifyAdminToken(readAdminBearer(req)));
  return legacyOk || jwtOk;
}

function isAnalyticsAuthConfigured() {
  const legacy = String(process.env.ANALYTICS_SECRET || '').trim();
  const adminReady =
    String(process.env.ADMIN_PASSWORD || '').trim() && Boolean(getAdminJwtSecret());
  return Boolean(legacy) || adminReady;
}

function normalizeMysqlRow(row) {
  const out = {};
  if (!row || typeof row !== 'object') return out;
  for (const [k, v] of Object.entries(row)) {
    if (v == null) out[k] = null;
    else if (typeof v === 'bigint') out[k] = Number(v);
    else if (v instanceof Date) out[k] = v.toISOString();
    else out[k] = v;
  }
  return out;
}

function analyticsTrafficSourceLabel(utmSource, utmMedium, utmCampaign, entryReferrer) {
  const u = String(utmSource || '').trim();
  if (u) {
    const bits = [u, String(utmMedium || '').trim(), String(utmCampaign || '').trim()].filter(Boolean);
    return `UTM · ${bits.join(' · ')}`;
  }
  const ref = String(entryReferrer || '').trim();
  if (!ref) return 'Direct / bookmark / in-app';
  try {
    const hostname = new URL(ref).hostname;
    return hostname ? `Referrer · ${hostname}` : `Referrer · ${ref.slice(0, 72)}`;
  } catch (_) {
    return `Referrer · ${ref.slice(0, 72)}`;
  }
}

async function insertProductOrder(req, payload) {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME,
    port: Number(process.env.DB_PORT) || 3306,
    connectTimeout: 10000,
  });

  try {
    const {
      productName,
      name,
      email,
      contactNumber,
      message,
      location,
      institution,
      deliveryAddress,
      acceptTerms,
      payment,
      bullsEyeIncompleteCheckout,
      paymentIncompleteReason,
      orderId: draftReference,
      totalAmount,
      advanceAmount,
      remainingAmount,
      advancePercent,
    } = payload;

    // If payment metadata exists, treat order as confirmed.
    const status = payment ? 'confirmed' : 'pending';
    const paymentInfo = payment ? JSON.stringify(payment) : null;
    let finalMessage;
    if (paymentInfo) {
      finalMessage = `${message || ''}\n\nPaymentMeta: ${paymentInfo}`.trim();
    } else if (bullsEyeIncompleteCheckout && isBullsEyeProductName(productName)) {
      const reason = String(paymentIncompleteReason || 'unknown').slice(0, 120);
      const pricingParts = [
        totalAmount != null && Number.isFinite(Number(totalAmount)) ? `Total ₹${totalAmount}` : null,
        advancePercent != null && Number.isFinite(Number(advancePercent))
          ? `${advancePercent}% advance`
          : null,
        advanceAmount != null && Number.isFinite(Number(advanceAmount)) ? `Advance ₹${advanceAmount}` : null,
        remainingAmount != null && Number.isFinite(Number(remainingAmount))
          ? `Balance ₹${remainingAmount}`
          : null,
        draftReference ? `Draft: ${draftReference}` : null,
      ].filter(Boolean);
      finalMessage = [
        message || '',
        '',
        "[Bull's Eye — payment not completed]",
        `Reason: ${reason}`,
        pricingParts.length ? `Quoted: ${pricingParts.join(' | ')}` : '',
      ]
        .join('\n')
        .trim();
    } else {
      finalMessage = message || null;
    }

    const [result] = await connection.execute(
      `INSERT INTO product_orders
      (product_name, customer_name, email, contact_number, message, location, institution, delivery_address, terms_accepted, order_status, ip_address, user_agent)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        productName,
        name,
        email,
        contactNumber,
        finalMessage,
        location,
        institution,
        deliveryAddress,
        acceptTerms ? 1 : 0,
        status,
        req.ip || null,
        req.get('user-agent') || null,
      ]
    );

    return {
      insertedId: result.insertId,
      status,
    };
  } finally {
    await connection.end();
  }
}

async function insertBullsEyeConfirmedOrder(req, payload) {
  const pool = getMysqlPool();
  // Pool reuses warm connections — no TCP+auth handshake on the hot path.
  // Fall back to a one-shot connection only if the pool can't be built.
  const connection = pool || (await mysql.createConnection(getMysqlConfig()));
  const usePool = !!pool;

  try {
    const {
      productName,
      name,
      email,
      contactNumber,
      message,
      location,
      institution,
      deliveryAddress,
      acceptTerms,
      payment,
      orderId: draftReference,
      totalAmount,
      advancePercent,
      advanceAmount,
      remainingAmount,
      couponCode,
      couponPercent,
      discountAmount,
      originalAmount,
    } = payload;

    const paymentJson = JSON.stringify(payment);
    const couponCodeNorm = couponCode ? String(couponCode).trim().toUpperCase() : null;

    try {
      const [result] = await connection.execute(
        `INSERT INTO bulls_eye_confirmed_orders
        (product_name, customer_name, email, contact_number, message, location, institution, delivery_address, terms_accepted,
         draft_reference, total_amount_rupees, advance_percent, advance_amount_rupees, remaining_amount_rupees,
         coupon_code, coupon_percent, discount_amount_rupees, original_amount_rupees,
         razorpay_order_id, razorpay_payment_id, payment_response_json, ip_address, user_agent)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          productName,
          name,
          email,
          contactNumber,
          message || null,
          location,
          institution,
          deliveryAddress,
          acceptTerms ? 1 : 0,
          draftReference || null,
          Number(totalAmount),
          Number(advancePercent),
          Number(advanceAmount),
          Number(remainingAmount),
          couponCodeNorm,
          couponPercent != null && Number.isFinite(Number(couponPercent)) ? Number(couponPercent) : null,
          discountAmount != null && Number.isFinite(Number(discountAmount)) ? Number(discountAmount) : null,
          originalAmount != null && Number.isFinite(Number(originalAmount)) ? Number(originalAmount) : null,
          payment.razorpay_order_id,
          payment.razorpay_payment_id,
          paymentJson,
          req.ip || null,
          req.get('user-agent') || null,
        ]
      );

      // usage_count UPDATE is fire-and-forget: it opens a separate connection
      // (1-3s on a remote DB) and we don't need to wait for it before
      // confirming the order to the customer. Cache may be stale by 1 increment
      // but it's checked against usage_limit which has plenty of headroom.
      if (couponCodeNorm) {
        incrementCouponUsage(couponCodeNorm).catch((e) =>
          console.warn('[coupons] async increment failed:', e.message)
        );
      }

      return {
        insertedId: result.insertId,
        status: 'confirmed',
        duplicate: false,
      };
    } catch (err) {
      const isDup = err.code === 'ER_DUP_ENTRY' || err.errno === 1062;
      if (isDup) {
        const [rows] = await connection.execute(
          'SELECT id FROM bulls_eye_confirmed_orders WHERE razorpay_payment_id = ? LIMIT 1',
          [payment.razorpay_payment_id]
        );
        if (rows.length === 0) throw err;
        return {
          insertedId: rows[0].id,
          status: 'confirmed',
          duplicate: true,
        };
      }
      if (err.code === 'ER_NO_SUCH_TABLE') {
        err.userMessage =
          "Run backend/sql/bulls_eye_confirmed_orders.sql on your MySQL database (table bulls_eye_confirmed_orders is missing).";
      }
      throw err;
    }
  } finally {
    // Pool connections auto-release; only end one-shot fallback connections.
    if (!usePool && connection && typeof connection.end === 'function') {
      await connection.end();
    }
  }
}

async function insertBravaConfirmedOrder(req, payload) {
  const pool = getMysqlPool();
  const connection = pool || (await mysql.createConnection(getMysqlConfig()));
  const usePool = !!pool;

  try {
    const {
      productName,
      name,
      email,
      contactNumber,
      message,
      location,
      institution,
      deliveryAddress,
      acceptTerms,
      payment,
      orderId: draftReference,
      totalAmount,
      advancePercent,
      advanceAmount,
      remainingAmount,
      couponCode,
      couponPercent,
      discountAmount,
      originalAmount,
    } = payload;

    const paymentJson = JSON.stringify(payment);
    const couponCodeNorm = couponCode ? String(couponCode).trim().toUpperCase() : null;

    try {
      const [result] = await connection.execute(
        `INSERT INTO brava_confirmed_orders
        (product_name, customer_name, email, contact_number, message, location, institution, delivery_address, terms_accepted,
         draft_reference, total_amount_rupees, advance_percent, advance_amount_rupees, remaining_amount_rupees,
         coupon_code, coupon_percent, discount_amount_rupees, original_amount_rupees,
         razorpay_order_id, razorpay_payment_id, payment_response_json, ip_address, user_agent)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          productName,
          name,
          email,
          contactNumber,
          message || null,
          location,
          institution,
          deliveryAddress,
          acceptTerms ? 1 : 0,
          draftReference || null,
          Number(totalAmount),
          Number(advancePercent),
          Number(advanceAmount),
          Number(remainingAmount),
          couponCodeNorm,
          couponPercent != null && Number.isFinite(Number(couponPercent)) ? Number(couponPercent) : null,
          discountAmount != null && Number.isFinite(Number(discountAmount)) ? Number(discountAmount) : null,
          originalAmount != null && Number.isFinite(Number(originalAmount)) ? Number(originalAmount) : null,
          payment.razorpay_order_id,
          payment.razorpay_payment_id,
          paymentJson,
          req.ip || null,
          req.get('user-agent') || null,
        ]
      );

      if (couponCodeNorm) {
        incrementCouponUsage(couponCodeNorm).catch((e) =>
          console.warn('[coupons] async increment failed:', e.message)
        );
      }

      return {
        insertedId: result.insertId,
        status: 'confirmed',
        duplicate: false,
      };
    } catch (err) {
      const isDup = err.code === 'ER_DUP_ENTRY' || err.errno === 1062;
      if (isDup) {
        const [rows] = await connection.execute(
          'SELECT id FROM brava_confirmed_orders WHERE razorpay_payment_id = ? LIMIT 1',
          [payment.razorpay_payment_id]
        );
        if (rows.length === 0) throw err;
        return {
          insertedId: rows[0].id,
          status: 'confirmed',
          duplicate: true,
        };
      }
      if (err.code === 'ER_NO_SUCH_TABLE') {
        err.userMessage =
          'Run backend/sql/brava_confirmed_orders.sql on your MySQL database (table brava_confirmed_orders is missing).';
      }
      throw err;
    }
  } finally {
    if (!usePool && connection && typeof connection.end === 'function') {
      await connection.end();
    }
  }
}

app.get('/health', (_req, res) => {
  res.json({ success: true, message: 'Backend is running' });
});

app.post('/api/demo/book', async (req, res) => {
  console.log('Demo request:', req.body);

  // =========================================================================
  // BYPASS INTERCEPTOR FOR API TESTING (Commented Out to Reactivate Production)
  // =========================================================================
  /*
  const BYPASS_FOR_TESTING = true; // Set to false to restore original production flow
  if (BYPASS_FOR_TESTING) {
    console.log('[TEST-BYPASS] /api/demo/book intercept active.');
    return res.json({
      success: true,
      message: 'Test Bypass Mode: DB write and email sending skipped.',
      emailStatus: { sent: false, reason: 'skipped_for_testing' },
      dbSaved: true,
      dbError: null
    });
  }
  */
  // =========================================================================
  const { name, email, contactNumber, location, message, organization, product } = req.body || {};
  let emailStatus = { sent: false, reason: 'not_attempted' };
  let dbSave = { saved: false, reason: 'skipped' };
  if (isValidEmail(email)) {
    dbSave = await persistDemoRequestToDb(req, req.body);
    if (!dbSave.saved) {
      console.warn('[demo/book] Could not save to demo_requests:', dbSave.reason);
    }
    const detailRows = [
      { label: 'Full name', value: name || '—' },
      { label: 'Email', value: email },
      { label: 'Phone', value: contactNumber || '—' },
      { label: 'Organisation', value: organization || '—' },
      { label: 'Location', value: location || '—' },
      { label: 'Product / topic', value: product || '—' },
      { label: 'Message', value: message || '—' },
    ];
    const custIntro = [
      'Thank you for your interest in ONE Simulation.',
      'We have received your enquiry and a member of our team will contact you shortly to discuss your requirements.',
    ];
    const teamIntro = ['New submission from the website “Book a demo / Enquire” form.'];
    emailStatus = await sendCustomerAndTeamMail({
      customerEmail: email,
      subject: 'We have received your enquiry · ONE Simulation',
      customerText: plainTextFromEmailParts({
        headline: 'THANK YOU FOR YOUR ENQUIRY',
        greetingName: name || 'Customer',
        introParagraphs: custIntro,
        detailRows,
      }),
      customerHtml: buildOfficialEmailHtml({
        preheader: 'Your enquiry has been received.',
        headline: 'Thank you for your enquiry',
        greetingName: name || 'Customer',
        introParagraphs: custIntro,
        detailRows,
        badge: 'Acknowledgement',
      }),
      teamSubject: `[Team] Demo / enquiry · ${name || email}`,
      teamText: plainTextFromEmailParts({
        headline: 'NEW DEMO / ENQUIRY',
        greetingName: null,
        introParagraphs: teamIntro,
        detailRows,
      }),
      teamHtml: buildOfficialEmailHtml({
        preheader: `Lead: ${name || email}`,
        headline: 'New demo or product enquiry',
        greetingName: null,
        introParagraphs: teamIntro,
        detailRows,
        badge: 'Internal · Lead',
        footerExtraHtml:
          '<p style="margin:24px 0 0;color:#64748b;font-size:13px;">Source: Website form — Book a demo / Enquire</p>',
      }),
    });
  } else {
    emailStatus = { sent: false, reason: 'invalid_customer_email' };
  }
  res.json({
    success: true,
    message: 'Demo request received',
    emailStatus,
    dbSaved: dbSave.saved,
    dbError: dbSave.saved ? null : dbSave.reason || null,
  });
});

app.post('/api/partner/inquiry', async (req, res) => {
  console.log('Partner inquiry:', req.body);

  // =========================================================================
  // BYPASS INTERCEPTOR FOR API TESTING (Commented Out to Reactivate Production)
  // =========================================================================
  /*
  const BYPASS_FOR_TESTING = true; // Set to false to restore original production flow
  if (BYPASS_FOR_TESTING) {
    console.log('[TEST-BYPASS] /api/partner/inquiry intercept active.');
    return res.json({
      success: true,
      message: 'Test Bypass Mode: DB write and email sending skipped.',
      emailStatus: { sent: false, reason: 'skipped_for_testing' },
      dbSaved: true,
      dbError: null
    });
  }
  */
  // =========================================================================
  const b = req.body || {};
  let emailStatus = { sent: false, reason: 'not_attempted' };
  let dbSave = { saved: false, reason: 'skipped' };
  if (isValidEmail(b.email)) {
    dbSave = await persistPartnerInquiryToDb(req, req.body);
    if (!dbSave.saved) {
      console.warn('[partner/inquiry] Could not save to partner_inquiries:', dbSave.reason);
    }
    const detailRows = [
      { label: 'Full name', value: b.name || '—' },
      { label: 'Email', value: b.email },
      { label: 'Phone', value: b.contactNumber || '—' },
      { label: 'Organisation', value: b.organization || '—' },
      { label: 'Designation', value: b.designation || '—' },
      { label: 'Partnership type', value: b.partnerType || '—' },
      { label: 'Location', value: b.location || '—' },
      { label: 'Message', value: b.message || '—' },
    ];
    const custIntro = [
      'Thank you for your interest in partnering with ONE Simulation.',
      'We have registered your enquiry and our partnerships team will review it and reach out within a few business days.',
    ];
    const teamIntro = ['New submission from the “Partner with us” form on the website.'];
    emailStatus = await sendCustomerAndTeamMail({
      customerEmail: b.email,
      subject: 'Partnership enquiry received · ONE Simulation',
      customerText: plainTextFromEmailParts({
        headline: 'PARTNERSHIP ENQUIRY RECEIVED',
        greetingName: b.name || 'Customer',
        introParagraphs: custIntro,
        detailRows,
      }),
      customerHtml: buildOfficialEmailHtml({
        preheader: 'We will be in touch regarding partnership opportunities.',
        headline: 'Partnership enquiry received',
        greetingName: b.name || 'Customer',
        introParagraphs: custIntro,
        detailRows,
        badge: 'Partnerships',
      }),
      teamSubject: `[Team] Partner inquiry · ${b.name || b.email}`,
      teamText: plainTextFromEmailParts({
        headline: 'NEW PARTNER INQUIRY',
        greetingName: null,
        introParagraphs: teamIntro,
        detailRows,
      }),
      teamHtml: buildOfficialEmailHtml({
        preheader: `Partner lead: ${b.name || b.email}`,
        headline: 'New partnership enquiry',
        greetingName: null,
        introParagraphs: teamIntro,
        detailRows,
        badge: 'Internal · Partnerships',
        footerExtraHtml:
          '<p style="margin:24px 0 0;color:#64748b;font-size:13px;">Source: Website — Partner with us</p>',
      }),
    });
  } else {
    emailStatus = { sent: false, reason: 'invalid_customer_email' };
  }
  res.json({
    success: true,
    message: 'Partner inquiry received',
    emailStatus,
    dbSaved: dbSave.saved,
    dbError: dbSave.saved ? null : dbSave.reason || null,
  });
});

app.post('/api/brochure/download', async (req, res) => {
  console.log('Brochure download request:', req.body);
  const b = req.body || {};
  let emailStatus = { sent: false, reason: 'not_attempted' };
  let dbSave = { saved: false, reason: 'skipped' };
  if (isValidEmail(b.email)) {
    dbSave = await persistBrochureDownloadToDb(req, req.body);
    if (!dbSave.saved) {
      console.warn('[brochure/download] Could not save to brochure_downloads:', dbSave.reason);
    }
    const detailRows = [
      { label: 'Product', value: b.productName || '—' },
      { label: 'Name', value: b.name || '—' },
      { label: 'Email', value: b.email },
      { label: 'Phone', value: b.contactNumber || '—' },
      { label: 'Location', value: b.location || '—' },
      { label: 'Institution', value: b.institution || '—' },
      { label: 'Terms accepted', value: b.acceptTerms ? 'Yes' : 'No' },
    ];
    const custIntro = [
      `Thank you for downloading the brochure for ${b.productName || 'our product'}.`,
      'We hope you find the information useful. If you would like a conversation with our clinical or commercial team, simply reply to this email or write to services@onesimulation.co.in.',
    ];
    const teamIntro = ['A visitor completed the brochure download form on the website.'];
    emailStatus = await sendCustomerAndTeamMail({
      customerEmail: b.email,
      subject: `Brochure · ${b.productName || 'Product'} · ONE Simulation`,
      customerText: plainTextFromEmailParts({
        headline: 'BROCHURE DOWNLOAD',
        greetingName: b.name || 'Customer',
        introParagraphs: custIntro,
        detailRows,
      }),
      customerHtml: buildOfficialEmailHtml({
        preheader: `Your ${b.productName || 'product'} brochure`,
        headline: 'Thank you for your interest',
        greetingName: b.name || 'Customer',
        introParagraphs: custIntro,
        detailRows,
        badge: 'Resources',
      }),
      teamSubject: `[Team] Brochure lead · ${b.productName || 'product'} · ${b.name || b.email}`,
      teamText: plainTextFromEmailParts({
        headline: 'BROCHURE DOWNLOAD LEAD',
        greetingName: null,
        introParagraphs: teamIntro,
        detailRows,
      }),
      teamHtml: buildOfficialEmailHtml({
        preheader: `Brochure: ${b.productName || 'product'}`,
        headline: 'Brochure download · new lead',
        greetingName: null,
        introParagraphs: teamIntro,
        detailRows,
        badge: 'Internal · Marketing',
        footerExtraHtml:
          '<p style="margin:24px 0 0;color:#64748b;font-size:13px;">Source: Website — Brochure download gate</p>',
      }),
    });
  } else {
    emailStatus = { sent: false, reason: 'invalid_customer_email' };
  }
  res.json({
    success: true,
    message: 'Brochure request recorded',
    emailStatus,
    dbSaved: dbSave.saved,
    dbError: dbSave.saved ? null : dbSave.reason || null,
  });
});

app.post('/api/career/apply', upload.single('resume'), async (req, res) => {
  console.log('Career application:', {
    fields: req.body,
    file: req.file
      ? {
        filename: req.file.filename,
        path: req.file.path,
        size: req.file.size,
        mimetype: req.file.mimetype,
      }
      : null,
  });

  if (!req.file) {
    return res.status(400).json({ success: false, message: 'Resume file is required' });
  }

  const position = req.body.position || '—';
  const name = req.body.name || '—';
  const email = req.body.email || '';
  let emailStatus = { sent: false, reason: 'not_attempted' };
  let dbSave = { saved: false, reason: 'skipped' };
  if (isValidEmail(email)) {
    dbSave = await persistCareerApplicationToDb(req, req.body);
    if (!dbSave.saved) {
      console.warn('[career/apply] Could not save to career_applications:', dbSave.reason);
    }
    const resumeName = req.file.originalname || req.file.filename;
    const detailRows = [
      { label: 'Position applied for', value: position },
      { label: 'Candidate name', value: name },
      { label: 'Email', value: email },
      { label: 'Resume file', value: resumeName },
    ];
    const custIntro = [
      `We have safely received your application for the position: ${position}.`,
      'Our talent team will review your profile. If your experience aligns with the role, we will contact you on the email address you provided.',
    ];
    const teamIntro = [
      'A new career application was submitted through the website.',
      `Resume is attached: ${resumeName}`,
    ];
    emailStatus = await sendCustomerAndTeamMail({
      customerEmail: email,
      subject: `Application received · ${position} · ONE Simulation`,
      customerText: plainTextFromEmailParts({
        headline: 'APPLICATION RECEIVED',
        greetingName: name,
        introParagraphs: custIntro,
        detailRows,
      }),
      customerHtml: buildOfficialEmailHtml({
        preheader: 'We received your job application.',
        headline: 'Application received',
        greetingName: name,
        introParagraphs: custIntro,
        detailRows,
        badge: 'Careers',
      }),
      teamSubject: `[Team] Career · ${position} · ${name}`,
      teamText: plainTextFromEmailParts({
        headline: 'NEW CAREER APPLICATION',
        greetingName: null,
        introParagraphs: teamIntro,
        detailRows,
      }),
      teamHtml: buildOfficialEmailHtml({
        preheader: `${name} · ${position}`,
        headline: 'New career application',
        greetingName: null,
        introParagraphs: teamIntro,
        detailRows,
        badge: 'Internal · HR',
        footerExtraHtml:
          '<p style="margin:24px 0 0;color:#64748b;font-size:13px;">Resume is attached to this email.</p>',
      }),
      teamAttachments: [
        {
          filename: req.file.originalname || 'resume',
          path: req.file.path,
        },
      ],
    });
  } else {
    emailStatus = { sent: false, reason: 'invalid_customer_email' };
  }

  res.json({
    success: true,
    message: 'Application submitted successfully',
    fileName: req.file.filename,
    emailStatus,
    dbSaved: dbSave.saved,
    dbError: dbSave.saved ? null : dbSave.reason || null,
  });
});

app.post('/api/meera/enquiry', async (req, res) => {
  const b = req.body || {};
  const name = String(b.name || '').trim();
  const email = String(b.email || '').trim();
  const contactNumber = String(b.contactNumber || '').trim();
  const location = String(b.location || '').trim();
  const organization = String(b.organization || '').trim();
  const message = String(b.message || '').trim();

  if (!isValidHumanText(name, 2)) {
    return res.status(400).json({ success: false, message: 'Valid name is required (letters only)' });
  }
  if (!isValidEmail(email)) {
    return res.status(400).json({ success: false, message: 'Valid email is required' });
  }
  if (!isValidContactNumber(contactNumber)) {
    return res.status(400).json({ success: false, message: 'Valid 10-digit mobile number is required' });
  }
  if (!isValidHumanText(location, 2)) {
    return res.status(400).json({ success: false, message: 'Valid location is required' });
  }
  if (organization && organization.length > 255) {
    return res.status(400).json({ success: false, message: 'Organization name is too long' });
  }
  if (message.length > 2000) {
    return res.status(400).json({ success: false, message: 'Message is too long' });
  }
  const payload = {
    ...b,
    name,
    email,
    contactNumber,
    location,
    organization,
    message,
  };
  const dbSave = await persistMeeraEnquiryToDb(req, payload);
  if (!dbSave.saved) {
    return res.status(500).json({
      success: false,
      message: 'Could not save enquiry',
      dbError: dbSave.reason || 'unknown',
    });
  }
  return res.json({
    success: true,
    message: 'MEERA enquiry submitted',
    dbSaved: true,
  });
});

/**
 * Public-facing list of currently usable coupons for a given product.
 * Used to render the "Available coupons" UI. Private coupons (is_public=0)
 * are excluded — they still work via /api/coupons/validate if the user types the code.
 */
app.get('/api/coupons/public', async (req, res) => {
  if (!process.env.DB_HOST || !process.env.DB_USER || !process.env.DB_NAME) {
    return res.json({ success: true, coupons: [] });
  }
  const requestedScope = String(req.query.productScope || 'all').toLowerCase();
  try {
    const all = await getAllCouponsCached();
    const now = new Date();
    const coupons = all
      .filter((r) => {
        if (!r.is_active || !r.is_public) return false;
        const scope = String(r.product_scope || 'all').toLowerCase();
        if (scope !== 'all' && scope !== requestedScope) return false;
        if (r.valid_from && new Date(r.valid_from) > now) return false;
        if (r.valid_until && new Date(r.valid_until) < now) return false;
        if (r.usage_limit != null && Number(r.usage_count) >= Number(r.usage_limit)) return false;
        return true;
      })
      .sort((a, b) => Number(b.discount_percent) - Number(a.discount_percent) || a.id - b.id)
      .map((r) => ({
        code: r.code,
        label: r.label,
        percent: Number(r.discount_percent),
        appliesTo: String(r.applies_to || 'full').toLowerCase(),
        productScope: String(r.product_scope || 'all').toLowerCase(),
      }));
    return res.json({ success: true, coupons });
  } catch (err) {
    console.error('[coupons] /public error:', err.message);
    return res.status(500).json({ success: false, message: 'Unable to fetch coupons.' });
  }
});

/**
 * Validate a coupon code against the live `coupons` row.
 * Body: { code, productScope?, orderAmount?, payMode? ('full' | 'deposit') }
 * Returns coupon details + computed discountAmount when valid.
 */
/**
 * Internal helper — invalidate the in-memory coupon cache so subsequent
 * reads pick up admin changes immediately. Called by manage-coupons.js
 * after it mutates the table. Idempotent and cheap, no auth needed
 * because the worst case is a single extra DB read.
 */
app.post('/api/coupons/refresh-cache', (_req, res) => {
  invalidateCouponCache();
  return res.json({ success: true, message: 'Coupon cache invalidated.' });
});

app.post('/api/coupons/validate', async (req, res) => {
  const { code, productScope, orderAmount, payMode } = req.body || {};
  const result = await lookupActiveCoupon({
    code,
    productScope,
    orderAmount,
    payMode,
  });

  if (!result.ok) {
    return res.status(200).json({
      success: false,
      reason: result.reason,
      message: result.message,
    });
  }

  const amt = Number(orderAmount);
  const discountAmount = Number.isFinite(amt)
    ? Math.round((amt * result.coupon.percent) / 100)
    : null;

  return res.json({
    success: true,
    coupon: result.coupon,
    discountAmount,
    finalAmount: Number.isFinite(amt) && discountAmount != null ? amt - discountAmount : null,
  });
});

app.post('/api/order/draft', (req, res) => {
  console.log('Draft order:', req.body);
  res.json({
    success: true,
    message: 'Draft order created',
    orderId: makeOrderId('DRAFT'),
  });
});

app.post('/api/order/submit', async (req, res) => {
  console.log('Order submit:', req.body);

  // =========================================================================
  // BYPASS INTERCEPTOR FOR API TESTING (Commented Out to Reactivate Production)
  // =========================================================================
  /*
  const BYPASS_FOR_TESTING = true; // Set to false to restore original production flow
  if (BYPASS_FOR_TESTING) {
    console.log('[TEST-BYPASS] /api/order/submit intercept active.');
    return res.json({
      success: true,
      message: 'Test Bypass Mode: Simulated payment, database insert skipped, email send skipped.',
      orderId: req.body.orderId || `MOCK_ORDER_${Math.floor(Math.random() * 1000000)}`,
      dbOrderId: 888,
      orderStatus: 'confirmed',
      emailStatus: { sent: false, reason: 'skipped_for_testing' }
    });
  }
  */
  // =========================================================================
  try {
    const requiredFields = ['productName', 'name', 'email', 'contactNumber', 'location', 'institution', 'deliveryAddress'];
    const missing = requiredFields.filter((f) => !req.body?.[f]);
    if (missing.length > 0) {
      return res.status(400).json({
        success: false,
        message: `Missing required fields: ${missing.join(', ')}`,
      });
    }

    if (isBullsEyeProductName(req.body.productName)) {
      if (req.body.payment) {
        if (!verifyRazorpayPaymentSignature(req.body.payment)) {
          return res.status(400).json({
            success: false,
            message: 'Payment verification failed. Order was not saved.',
          });
        }
        const amountKeys = ['totalAmount', 'advancePercent', 'advanceAmount', 'remainingAmount'];
        const badAmounts = amountKeys.filter((k) => !Number.isFinite(Number(req.body[k])));
        if (badAmounts.length > 0) {
          return res.status(400).json({
            success: false,
            message: `Missing or invalid pricing fields: ${badAmounts.join(', ')}`,
          });
        }

        await revalidateOrderCouponOnBody(req.body, 'bulls_eye');

        const saved = await insertBullsEyeConfirmedOrder(req, req.body);

        // Respond immediately. Emails are fired in the background so the
        // user lands on the order-success page as soon as the DB write is
        // durable — SMTP latency (4–10s) no longer blocks the success screen.
        if (!saved.duplicate) {
          sendOrderSuccessEmails(req.body, saved.insertedId).catch((mailError) => {
            console.error('Order email send failed (async):', mailError.message);
          });
        }

        return res.json({
          success: true,
          message: saved.duplicate
            ? 'This payment was already recorded.'
            : 'Order submitted and saved',
          orderId: req.body.orderId || `ORDER_${saved.insertedId}`,
          dbOrderId: saved.insertedId,
          orderStatus: saved.status,
          emailStatus: saved.duplicate
            ? { sent: false, reason: 'duplicate_payment' }
            : { sent: false, reason: 'queued_async' },
          savedTo: 'bulls_eye_confirmed_orders',
        });
      }

      if (req.body.bullsEyeIncompleteCheckout === true) {
        const amountKeys = ['totalAmount', 'advancePercent', 'advanceAmount', 'remainingAmount'];
        const badAmounts = amountKeys.filter((k) => !Number.isFinite(Number(req.body[k])));
        if (badAmounts.length > 0) {
          return res.status(400).json({
            success: false,
            message: `Missing or invalid pricing fields: ${badAmounts.join(', ')}`,
          });
        }

        const saved = await insertProductOrder(req, req.body);
        let emailStatus = { sent: false, reason: 'not_attempted' };
        const reason = req.body.paymentIncompleteReason || 'unknown';
        const advPct = Number(req.body.advancePercent);
        const payLabel =
          advPct >= 100 ? 'Selected: full payment (₹)' : `${advPct}% deposit (₹)`;
        const detailRows = productOrderDetailRows(req.body, saved.insertedId, [
          { label: 'Checkout status', value: 'Payment not completed' },
          { label: 'Session note', value: reason },
          { label: 'Quoted total (₹)', value: String(req.body.totalAmount) },
          { label: payLabel, value: String(req.body.advanceAmount) },
          { label: 'Balance (₹)', value: String(req.body.remainingAmount) },
        ]);
        const custIntro = [
          'Thank you for your interest in the Bull’s Eye Simulator.',
          'We have securely saved the details you entered. It appears that the payment step was not completed — for example, the payment window may have been closed before the transaction finished.',
          'There is no action required from you right now. Our sales team will contact you shortly to help you complete your booking.',
        ];
        const teamIntro = [
          'Bull’s Eye checkout: lead captured in product_orders. Payment was not completed or checkout was abandoned.',
          `Tagged reason from application: ${reason}`,
        ];
        try {
          emailStatus = await sendCustomerAndTeamMail({
            customerEmail: req.body.email,
            subject: `Bull’s Eye · We have your details · ONE Simulation`,
            customerText: plainTextFromEmailParts({
              headline: 'CHECKOUT NOT COMPLETED — WE ARE HERE TO HELP',
              greetingName: req.body.name,
              introParagraphs: custIntro,
              detailRows,
            }),
            customerHtml: buildOfficialEmailHtml({
              preheader: 'Your Bull’s Eye enquiry is on file. Our team will help you complete payment.',
              headline: 'Thank you — your details are saved',
              greetingName: req.body.name,
              introParagraphs: custIntro,
              detailRows,
              badge: 'Bull’s Eye',
            }),
            teamSubject: `[Team] Bull’s Eye · Payment incomplete · #${saved.insertedId}`,
            teamText: plainTextFromEmailParts({
              headline: 'BULL’S EYE — INCOMPLETE CHECKOUT',
              greetingName: null,
              introParagraphs: teamIntro,
              detailRows,
            }),
            teamHtml: buildOfficialEmailHtml({
              preheader: `Incomplete checkout #${saved.insertedId}`,
              headline: 'Bull’s Eye · Incomplete checkout',
              greetingName: null,
              introParagraphs: teamIntro,
              detailRows,
              badge: 'Internal · Sales',
              footerExtraHtml:
                '<p style="margin:24px 0 0;color:#64748b;font-size:13px;">Row stored in <strong>product_orders</strong>. Follow up to convert.</p>',
            }),
          });
        } catch (mailErr) {
          console.error('Bull lead email failed:', mailErr.message);
          emailStatus = { sent: false, reason: 'send_failed' };
        }
        return res.json({
          success: true,
          message: 'Lead saved (checkout without completed payment)',
          orderId: req.body.orderId || `ORDER_${saved.insertedId}`,
          dbOrderId: saved.insertedId,
          orderStatus: saved.status,
          emailStatus,
          savedTo: 'product_orders',
        });
      }

      return res.status(400).json({
        success: false,
        message:
          "Bull's Eye: send either verified payment details or bullsEyeIncompleteCheckout: true to save an unpaid lead.",
      });
    }

    if (isBravaProductName(req.body.productName)) {
      if (req.body.payment) {
        if (!verifyRazorpayPaymentSignature(req.body.payment)) {
          return res.status(400).json({
            success: false,
            message: 'Payment verification failed. Order was not saved.',
          });
        }
        const amountKeys = ['totalAmount', 'advancePercent', 'advanceAmount', 'remainingAmount'];
        const badAmounts = amountKeys.filter((k) => !Number.isFinite(Number(req.body[k])));
        if (badAmounts.length > 0) {
          return res.status(400).json({
            success: false,
            message: `Missing or invalid pricing fields: ${badAmounts.join(', ')}`,
          });
        }

        await revalidateOrderCouponOnBody(req.body, 'brava');

        const savedBrava = await insertBravaConfirmedOrder(req, req.body);
        console.log(
          '[brava] Paid order saved:',
          savedBrava.insertedId,
          req.body.email,
          savedBrava.duplicate ? '(duplicate)' : ''
        );

        if (!savedBrava.duplicate) {
          sendOrderSuccessEmails(req.body, savedBrava.insertedId).catch((mailError) => {
            console.error('Brava order email send failed (async):', mailError.message);
          });
        }

        return res.json({
          success: true,
          message: savedBrava.duplicate
            ? 'This payment was already recorded.'
            : 'Order submitted and saved',
          orderId: req.body.orderId || `ORDER_${savedBrava.insertedId}`,
          dbOrderId: savedBrava.insertedId,
          orderStatus: savedBrava.status,
          emailStatus: savedBrava.duplicate
            ? { sent: false, reason: 'duplicate_payment' }
            : { sent: false, reason: 'queued_async' },
          savedTo: 'brava_confirmed_orders',
        });
      }

      const bravaIncomplete =
        req.body.bravaIncompleteCheckout === true || req.body.bullsEyeIncompleteCheckout === true;
      if (bravaIncomplete) {
        const amountKeys = ['totalAmount', 'advancePercent', 'advanceAmount', 'remainingAmount'];
        const badAmounts = amountKeys.filter((k) => !Number.isFinite(Number(req.body[k])));
        if (badAmounts.length > 0) {
          return res.status(400).json({
            success: false,
            message: `Missing or invalid pricing fields: ${badAmounts.join(', ')}`,
          });
        }

        const savedBravaLead = await insertProductOrder(req, req.body);
        let emailStatusBrava = { sent: false, reason: 'not_attempted' };
        const reasonBrava = req.body.paymentIncompleteReason || 'unknown';
        const advPctBrava = Number(req.body.advancePercent);
        const payLabelBrava =
          advPctBrava >= 100 ? 'Selected: full payment (₹)' : `${advPctBrava}% deposit (₹)`;
        const detailRowsBrava = productOrderDetailRows(req.body, savedBravaLead.insertedId, [
          { label: 'Checkout status', value: 'Payment not completed' },
          { label: 'Session note', value: reasonBrava },
          { label: 'Quoted total (₹)', value: String(req.body.totalAmount) },
          { label: payLabelBrava, value: String(req.body.advanceAmount) },
          { label: 'Balance (₹)', value: String(req.body.remainingAmount) },
        ]);
        const custIntroBrava = [
          'Thank you for your interest in the B.R.E.V.A Simulator.',
          'We have securely saved the details you entered. It appears that the payment step was not completed.',
          'Our sales team will contact you shortly to help you complete your booking.',
        ];
        const teamIntroBrava = [
          'B.R.E.V.A checkout: lead captured in product_orders. Payment was not completed or checkout was abandoned.',
          `Tagged reason from application: ${reasonBrava}`,
        ];
        try {
          emailStatusBrava = await sendCustomerAndTeamMail({
            customerEmail: req.body.email,
            subject: `B.R.E.V.A · We have your details · ONE Simulation`,
            customerText: plainTextFromEmailParts({
              headline: 'CHECKOUT NOT COMPLETED — WE ARE HERE TO HELP',
              greetingName: req.body.name,
              introParagraphs: custIntroBrava,
              detailRows: detailRowsBrava,
            }),
            customerHtml: buildOfficialEmailHtml({
              preheader: 'Your B.R.E.V.A enquiry is on file.',
              headline: 'Thank you — your details are saved',
              greetingName: req.body.name,
              introParagraphs: custIntroBrava,
              detailRows: detailRowsBrava,
              badge: 'B.R.E.V.A',
            }),
            teamSubject: `[Team] B.R.E.V.A · Payment incomplete · #${savedBravaLead.insertedId}`,
            teamText: plainTextFromEmailParts({
              headline: 'B.R.E.V.A — INCOMPLETE CHECKOUT',
              greetingName: null,
              introParagraphs: teamIntroBrava,
              detailRows: detailRowsBrava,
            }),
            teamHtml: buildOfficialEmailHtml({
              preheader: `Incomplete checkout #${savedBravaLead.insertedId}`,
              headline: 'B.R.E.V.A · Incomplete checkout',
              greetingName: null,
              introParagraphs: teamIntroBrava,
              detailRows: detailRowsBrava,
              badge: 'Internal · Sales',
              footerExtraHtml:
                '<p style="margin:24px 0 0;color:#64748b;font-size:13px;">Row stored in <strong>product_orders</strong>. Follow up to convert.</p>',
            }),
          });
        } catch (mailErr) {
          console.error('Brava lead email failed:', mailErr.message);
          emailStatusBrava = { sent: false, reason: 'send_failed' };
        }
        return res.json({
          success: true,
          message: 'Lead saved (checkout without completed payment)',
          orderId: req.body.orderId || `ORDER_${savedBravaLead.insertedId}`,
          dbOrderId: savedBravaLead.insertedId,
          orderStatus: savedBravaLead.status,
          emailStatus: emailStatusBrava,
          savedTo: 'product_orders',
        });
      }

      return res.status(400).json({
        success: false,
        message:
          "B.R.E.V.A: send either verified payment details or bravaIncompleteCheckout: true to save an unpaid lead.",
      });
    }

    const savedNonBull = await insertProductOrder(req, req.body);
    let emailStatusNonBull = { sent: false, reason: 'not_attempted' };
    const detailRowsNb = productOrderDetailRows(req.body, savedNonBull.insertedId);
    const custIntroNb = [
      `Thank you for your enquiry regarding ${req.body.productName}.`,
      'We have received the information you submitted through our website. A representative will contact you using the details below.',
    ];
    const teamIntroNb = [
      'New product enquiry from website checkout (contact-only flow; no payment on this submission).',
    ];
    try {
      emailStatusNonBull = await sendCustomerAndTeamMail({
        customerEmail: req.body.email,
        subject: `Enquiry received · ${req.body.productName} · ONE Simulation`,
        customerText: plainTextFromEmailParts({
          headline: 'ENQUIRY RECEIVED',
          greetingName: req.body.name,
          introParagraphs: custIntroNb,
          detailRows: detailRowsNb,
        }),
        customerHtml: buildOfficialEmailHtml({
          preheader: `We received your enquiry for ${req.body.productName}.`,
          headline: 'Product enquiry received',
          greetingName: req.body.name,
          introParagraphs: custIntroNb,
          detailRows: detailRowsNb,
          badge: 'Product enquiry',
        }),
        teamSubject: `[Team] Product enquiry · ${req.body.productName} · #${savedNonBull.insertedId}`,
        teamText: plainTextFromEmailParts({
          headline: 'NEW PRODUCT ENQUIRY',
          greetingName: null,
          introParagraphs: teamIntroNb,
          detailRows: detailRowsNb,
        }),
        teamHtml: buildOfficialEmailHtml({
          preheader: `${req.body.productName} · ${req.body.name}`,
          headline: 'New product enquiry',
          greetingName: null,
          introParagraphs: teamIntroNb,
          detailRows: detailRowsNb,
          badge: 'Internal · Sales',
          footerExtraHtml:
            '<p style="margin:24px 0 0;color:#64748b;font-size:13px;">Source: Website product checkout (enquiry only)</p>',
        }),
      });
    } catch (mailErr) {
      console.error('Enquiry email failed:', mailErr.message);
      emailStatusNonBull = { sent: false, reason: 'send_failed' };
    }

    return res.json({
      success: true,
      message: 'Order submitted and saved',
      orderId: req.body.orderId || `ORDER_${savedNonBull.insertedId}`,
      dbOrderId: savedNonBull.insertedId,
      orderStatus: savedNonBull.status,
      emailStatus: emailStatusNonBull,
    });
  } catch (error) {
    console.error('Order save failed:', error.message);
    const hint = error.userMessage ? ` ${error.userMessage}` : '';
    return res.status(500).json({
      success: false,
      message: `Order received but could not be saved to database.${hint}`,
    });
  }
});

app.post('/api/payment/create-order', async (req, res) => {
  const amount = Number(req.body.amount) || 0;
  const currency = req.body.currency || 'INR';
  const notes = req.body.notes || {};

  console.log('Create payment order:', req.body);

  if (!hasUsableRazorpayKey()) {
    return res.status(503).json({
      success: false,
      message:
        'Payment gateway is not configured. Set a valid RAZORPAY_KEY_ID in backend/.env and restart backend.',
    });
  }

  const secret = (process.env.RAZORPAY_KEY_SECRET || '').trim();
  if (!secret) {
    return res.status(503).json({
      success: false,
      message:
        'Payment gateway secret is missing. Set RAZORPAY_KEY_SECRET in backend/.env and restart backend.',
    });
  }

  if (!amount || amount < 100) {
    return res
      .status(400)
      .json({ success: false, message: 'Invalid payment amount. Amount must be at least 100 paise.' });
  }

  try {
    const authToken = Buffer.from(`${process.env.RAZORPAY_KEY_ID}:${secret}`).toString('base64');
    const receipt = makeOrderId('rcpt');

    const razorpayRes = await fetch('https://api.razorpay.com/v1/orders', {
      method: 'POST',
      headers: {
        Authorization: `Basic ${authToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        amount,
        currency,
        receipt,
        notes,
      }),
    });

    const razorpayBody = await razorpayRes.json();
    if (!razorpayRes.ok) {
      const errMsg =
        razorpayBody?.error?.description ||
        razorpayBody?.error?.code ||
        `Razorpay order creation failed with status ${razorpayRes.status}`;
      console.error('Razorpay order creation failed:', razorpayBody);
      return res.status(502).json({ success: false, message: errMsg });
    }

    return res.json({
      success: true,
      keyId: process.env.RAZORPAY_KEY_ID,
      order: razorpayBody,
    });
  } catch (error) {
    console.error('Razorpay API error:', error.message);
    return res.status(502).json({
      success: false,
      message: 'Unable to reach Razorpay right now. Please try again.',
    });
  }
});

app.post('/api/payment/verify', (req, res) => {
  console.log('Verify payment:', req.body);

  const secret = (process.env.RAZORPAY_KEY_SECRET || '').trim();
  if (!secret) {
    return res.status(503).json({
      success: false,
      message:
        'Payment verification is not configured. Set RAZORPAY_KEY_SECRET in backend/.env and restart backend.',
    });
  }

  const {
    razorpay_order_id: orderId,
    razorpay_payment_id: paymentId,
    razorpay_signature: signature,
  } = req.body || {};

  if (!orderId || !paymentId || !signature) {
    return res.status(400).json({ success: false, message: 'Missing Razorpay verification fields' });
  }

  const expected = crypto.createHmac('sha256', secret).update(`${orderId}|${paymentId}`).digest('hex');
  const isValid = expected === signature;
  if (!isValid) {
    return res.status(400).json({ success: false, message: 'Invalid payment signature' });
  }

  res.json({ success: true, message: 'Payment verified' });
});

app.post('/api/analytics/page-start', async (req, res) => {
  if (!process.env.DB_HOST || !process.env.DB_USER || !process.env.DB_NAME) {
    return res.status(503).json({ success: false, message: 'Database not configured' });
  }
  const body = req.body || {};
  const viewUuid = String(body.viewUuid || '').slice(0, 36);
  const sessionId = String(body.sessionId || '').slice(0, 64);
  const visitorId = String(body.visitorId || '').slice(0, 64);
  const pathRaw = String(body.path || '/').slice(0, 768);
  const pageTitle = body.pageTitle != null ? String(body.pageTitle).slice(0, 512) : null;
  const referrer = body.referrer != null ? String(body.referrer).slice(0, 2048) : null;
  const entryReferrer =
    body.entryReferrer != null ? String(body.entryReferrer).slice(0, 2048) : null;
  const utmSource = body.utm_source != null ? String(body.utm_source).slice(0, 255) : null;
  const utmMedium = body.utm_medium != null ? String(body.utm_medium).slice(0, 255) : null;
  const utmCampaign = body.utm_campaign != null ? String(body.utm_campaign).slice(0, 255) : null;
  const userAgent = req.get('user-agent') ? String(req.get('user-agent')).slice(0, 512) : null;

  if (!viewUuid || !sessionId || !visitorId || !pathRaw) {
    return res.status(400).json({ success: false, message: 'Missing viewUuid, sessionId, visitorId, or path' });
  }

  let connection;
  try {
    connection = await mysql.createConnection(getMysqlConfig());
    await connection.execute(
      `INSERT INTO analytics_page_views
      (view_uuid, session_id, visitor_id, path, page_title, referrer, entry_referrer, utm_source, utm_medium, utm_campaign, user_agent)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        viewUuid,
        sessionId,
        visitorId,
        pathRaw,
        pageTitle,
        referrer,
        entryReferrer,
        utmSource || null,
        utmMedium || null,
        utmCampaign || null,
        userAgent,
      ]
    );
    return res.json({ success: true });
  } catch (err) {
    if (err && err.code === 'ER_DUP_ENTRY') {
      return res.json({ success: true, duplicate: true });
    }
    console.error('analytics page-start:', err.message);
    return res.status(500).json({ success: false, message: 'Could not record page view' });
  } finally {
    if (connection) await connection.end();
  }
});

app.post('/api/analytics/page-end', async (req, res) => {
  if (!process.env.DB_HOST || !process.env.DB_USER || !process.env.DB_NAME) {
    return res.status(503).json({ success: false, message: 'Database not configured' });
  }
  const viewUuid = String((req.body && req.body.viewUuid) || '').slice(0, 36);
  let durationMs = Number((req.body && req.body.durationMs) || 0);
  if (!Number.isFinite(durationMs)) durationMs = 0;
  durationMs = Math.max(0, Math.min(Math.round(durationMs), 172800000));
  if (!viewUuid) {
    return res.status(400).json({ success: false, message: 'Missing viewUuid' });
  }

  let connection;
  try {
    connection = await mysql.createConnection(getMysqlConfig());
    const [result] = await connection.execute(
      `UPDATE analytics_page_views SET duration_ms = ? WHERE view_uuid = ? AND duration_ms IS NULL`,
      [durationMs, viewUuid]
    );
    return res.json({ success: true, updated: result && result.affectedRows > 0 });
  } catch (err) {
    console.error('analytics page-end:', err.message);
    return res.status(500).json({ success: false, message: 'Could not update duration' });
  } finally {
    if (connection) await connection.end();
  }
});

app.post('/api/admin/login', (req, res) => {
  const password = String((req.body && req.body.password) || '');
  const username = String((req.body && req.body.username) || '').trim();
  const expectedUser = String(process.env.ADMIN_USERNAME || 'admin').trim();
  const expectedPass = String(process.env.ADMIN_PASSWORD || '').trim();
  if (!expectedPass || !getAdminJwtSecret()) {
    return res.status(503).json({
      success: false,
      message:
        'Admin login not configured. Set ADMIN_USERNAME (optional), ADMIN_PASSWORD, and ADMIN_JWT_SECRET in backend/.env.',
    });
  }

  pruneAdminLoginFailures();
  const clientKey = getAdminLoginClientKey(req);
  const now = Date.now();
  const rec = adminLoginFailures.get(clientKey);
  if (rec?.lockedUntil && rec.lockedUntil > now) {
    const retrySec = Math.ceil((rec.lockedUntil - now) / 1000);
    return res.status(429).json({
      success: false,
      message: `Too many failed sign-in attempts. Try again in ${Math.ceil(retrySec / 60)} min.`,
    });
  }

  const loginWindowMs = 15 * 60 * 1000;
  const maxFailsPerWindow = 8;
  const lockoutMs = 15 * 60 * 1000;

  const userOk =
    username.length === expectedUser.length && safeEqualPassword(username, expectedUser);
  const passOk = safeEqualPassword(password, expectedPass);

  if (!userOk || !passOk) {
    let st = adminLoginFailures.get(clientKey);
    if (!st || st.windowEnd < now) {
      st = { fails: 0, windowEnd: now + loginWindowMs, lockedUntil: 0 };
    }
    st.fails += 1;
    if (st.fails >= maxFailsPerWindow) {
      st.lockedUntil = now + lockoutMs;
    }
    adminLoginFailures.set(clientKey, st);
    return res.status(401).json({ success: false, message: 'Invalid username or password' });
  }

  adminLoginFailures.delete(clientKey);
  const token = signAdminToken();
  if (!token) {
    return res.status(500).json({ success: false, message: 'Could not issue token' });
  }
  return res.json({ success: true, token });
});

function sanitizeAdminTableName(raw) {
  const s = String(raw || '').trim();
  if (!/^[a-zA-Z0-9_]{1,64}$/.test(s)) return null;
  return s;
}

app.get('/api/admin/meta/tables', requireAdminAuth, async (req, res) => {
  if (!process.env.DB_HOST || !process.env.DB_USER || !process.env.DB_NAME) {
    return res.status(503).json({ success: false, message: 'Database not configured' });
  }
  let connection;
  try {
    connection = await mysql.createConnection(getMysqlConfig());
    const [rows] = await connection.execute(
      `SELECT TABLE_NAME AS name
       FROM INFORMATION_SCHEMA.TABLES
       WHERE TABLE_SCHEMA = DATABASE()
         AND TABLE_TYPE = 'BASE TABLE'
       ORDER BY TABLE_NAME ASC`
    );
    /** Exact counts — TABLE_ROWS from INFORMATION_SCHEMA is often wrong after DELETE (InnoDB estimate). */
    const tables = await Promise.all(
      rows.map(async (r) => {
        const name = String(r.name);
        const quoted = name.replace(/`/g, '');
        try {
          const [crows] = await connection.query(`SELECT COUNT(*) AS c FROM \`${quoted}\``);
          const rowCount = Number(crows[0]?.c);
          return {
            name,
            rowCount: Number.isFinite(rowCount) ? rowCount : null,
          };
        } catch (e) {
          console.error(`admin meta/tables COUNT ${name}:`, e.message);
          return { name, rowCount: null };
        }
      })
    );
    return res.json({
      success: true,
      tables,
    });
  } catch (err) {
    console.error('admin meta/tables:', err.message);
    return res.status(500).json({ success: false, message: 'Could not list tables' });
  } finally {
    if (connection) await connection.end();
  }
});

app.get('/api/admin/meta/table/:tableName/rows', requireAdminAuth, async (req, res) => {
  if (!process.env.DB_HOST || !process.env.DB_USER || !process.env.DB_NAME) {
    return res.status(503).json({ success: false, message: 'Database not configured' });
  }
  const tableName = sanitizeAdminTableName(req.params.tableName);
  if (!tableName) {
    return res.status(400).json({ success: false, message: 'Invalid table name' });
  }
  let limit = Number(req.query.limit) || 200;
  if (!Number.isFinite(limit) || limit < 1) limit = 200;
  if (limit > 500) limit = 500;
  let offset = Number(req.query.offset) || 0;
  if (!Number.isFinite(offset) || offset < 0) offset = 0;
  /** Integer literals — MySQL/mysqld_stmt_execute often fails on LIMIT ? OFFSET ? placeholders. */
  const safeLimit = Math.min(500, Math.max(1, Math.floor(limit)));
  const safeOffset = Math.max(0, Math.floor(offset));

  let connection;
  try {
    connection = await mysql.createConnection(getMysqlConfig());
    const [[tableExists]] = await connection.execute(
      `SELECT 1 AS ok FROM INFORMATION_SCHEMA.TABLES
       WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = ? AND TABLE_TYPE = 'BASE TABLE' LIMIT 1`,
      [tableName]
    );
    if (!tableExists || !tableExists.ok) {
      return res.status(404).json({ success: false, message: `Table "${tableName}" not found` });
    }

    const [pkRows] = await connection.execute(
      `SELECT COLUMN_NAME FROM INFORMATION_SCHEMA.KEY_COLUMN_USAGE
       WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = ? AND CONSTRAINT_NAME = 'PRIMARY'
       ORDER BY ORDINAL_POSITION ASC`,
      [tableName]
    );
    const pkCols = pkRows.map((r) => String(r.COLUMN_NAME));

    let orderClause = '';
    if (pkCols.length > 0) {
      orderClause = ` ORDER BY ${pkCols.map((c) => `\`${c.replace(/`/g, '')}\` DESC`).join(', ')} `;
    } else {
      const [colRows] = await connection.execute(
        `SELECT COLUMN_NAME FROM INFORMATION_SCHEMA.COLUMNS
         WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = ?
         ORDER BY ORDINAL_POSITION ASC`,
        [tableName]
      );
      const colNames = colRows.map((r) => String(r.COLUMN_NAME));
      if (colNames.includes('id')) orderClause = ' ORDER BY `id` DESC ';
      else if (colNames.includes('created_at')) orderClause = ' ORDER BY `created_at` DESC ';
    }

    const allTime =
      String(req.query.allTime || '').toLowerCase() === '1' ||
      String(req.query.allTime || '').toLowerCase() === 'true';
    const fromRaw = String(req.query.from || '').trim();
    const toRaw = String(req.query.to || '').trim();
    let fromD = fromRaw ? new Date(fromRaw) : null;
    let toD = toRaw ? new Date(toRaw) : null;

    let whereClause = '';
    let whereParams = [];
    let dateFilterMeta = { applied: false };

    if (!allTime && fromD && toD && !Number.isNaN(fromD.getTime()) && !Number.isNaN(toD.getTime())) {
      if (fromD > toD) {
        const t = fromD;
        fromD = toD;
        toD = t;
      }

      const [typeRows] = await connection.execute(
        `SELECT COLUMN_NAME FROM INFORMATION_SCHEMA.COLUMNS
         WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = ?
           AND DATA_TYPE IN ('datetime', 'timestamp', 'date')
         ORDER BY ORDINAL_POSITION ASC`,
        [tableName]
      );
      const dtCols = typeRows.map((r) => String(r.COLUMN_NAME));
      const preferred = [
        'created_at',
        'updated_at',
        'started_at',
        'submitted_at',
        'booked_at',
        'applied_at',
        'order_date',
      ];
      let dateCol = preferred.find((c) => dtCols.includes(c)) || (dtCols[0] ? dtCols[0] : null);

      const reqCol = String(req.query.dateColumn || '').trim();
      if (reqCol && /^[a-zA-Z0-9_]+$/.test(reqCol) && dtCols.includes(reqCol)) {
        dateCol = reqCol;
      }

      if (dateCol) {
        const qc = String(dateCol).replace(/`/g, '');
        const fromDay = String(req.query.fromDay || '').trim();
        const toDay = String(req.query.toDay || '').trim();
        const ymdOk = (s) => /^\d{4}-\d{2}-\d{2}$/.test(s);
        if (ymdOk(fromDay) && ymdOk(toDay)) {
          let dStart = fromDay;
          let dEnd = toDay;
          if (dStart > dEnd) {
            const x = dStart;
            dStart = dEnd;
            dEnd = x;
          }
          /* Calendar Y-M-D matches the admin UI; avoids UTC/session skew from ISO timestamps. */
          whereClause = `WHERE DATE(\`${qc}\`) >= ? AND DATE(\`${qc}\`) <= ?`;
          whereParams = [dStart, dEnd];
          dateFilterMeta = {
            applied: true,
            column: dateCol,
            from: dStart,
            to: dEnd,
            mode: 'calendar_day',
          };
        } else {
          const fromSql = fromD.toISOString().slice(0, 19).replace('T', ' ');
          const toSql = toD.toISOString().slice(0, 19).replace('T', ' ');
          whereClause = `WHERE \`${qc}\` >= ? AND \`${qc}\` <= ?`;
          whereParams = [fromSql, toSql];
          dateFilterMeta = {
            applied: true,
            column: dateCol,
            from: fromSql,
            to: toSql,
            mode: 'timestamp',
          };
        }
      } else {
        dateFilterMeta = { applied: false, reason: 'no_datetime_column' };
      }
    } else if (!allTime && (fromRaw || toRaw)) {
      dateFilterMeta = { applied: false, reason: 'invalid_or_partial_range' };
    } else {
      dateFilterMeta = {
        applied: false,
        reason: allTime ? 'all_time' : 'no_range_sent',
      };
    }

    const quotedTable = tableName.replace(/`/g, '');
    const sqlParts = [`SELECT * FROM \`${quotedTable}\``];
    if (whereClause) sqlParts.push(whereClause);
    if (orderClause.trim()) sqlParts.push(orderClause.trim());
    sqlParts.push(`LIMIT ${safeLimit} OFFSET ${safeOffset}`);
    const sql = sqlParts.join(' ');
    const [rows] =
      whereParams.length > 0 ? await connection.query(sql, whereParams) : await connection.query(sql);

    return res.json({
      success: true,
      table: tableName,
      orderBy: orderClause.trim() || '(none — DB default)',
      dateFilter: dateFilterMeta,
      rows: rows.map(normalizeMysqlRow),
    });
  } catch (err) {
    console.error(`admin table rows ${tableName}:`, err.message);
    return res.status(500).json({
      success: false,
      message: err.message || 'Could not load table rows',
    });
  } finally {
    if (connection) await connection.end();
  }
});

app.get('/api/analytics/dashboard', async (req, res) => {
  if (!isAnalyticsAuthConfigured()) {
    return res.status(503).json({
      success: false,
      message:
        'Analytics auth not configured. Set ANALYTICS_SECRET, or set ADMIN_PASSWORD + ADMIN_JWT_SECRET for admin login.',
    });
  }
  if (!authAllowsAnalyticsDashboard(req)) {
    return res.status(401).json({
      success: false,
      message: 'Unauthorized — use admin login token (Bearer) or ANALYTICS_SECRET header.',
    });
  }
  if (!process.env.DB_HOST || !process.env.DB_USER || !process.env.DB_NAME) {
    return res.status(503).json({ success: false, message: 'Database not configured' });
  }

  const ymdOk = (s) => /^\d{4}-\d{2}-\d{2}$/.test(String(s || '').trim());
  const fromDayQ = String(req.query.fromDay || '').trim();
  const toDayQ = String(req.query.toDay || '').trim();

  const now = new Date();
  let to = req.query.to ? new Date(String(req.query.to)) : now;
  let from = req.query.from ? new Date(String(req.query.from)) : new Date(now.getTime() - 30 * 86400000);
  if (Number.isNaN(to.getTime())) to = now;
  if (Number.isNaN(from.getTime())) from = new Date(now.getTime() - 30 * 86400000);
  if (from > to) {
    const t = from;
    from = to;
    to = t;
  }

  const fromSql = from.toISOString().slice(0, 19).replace('T', ' ');
  const toSql = to.toISOString().slice(0, 19).replace('T', ' ');

  let startedAtWhere = 'started_at >= ? AND started_at <= ?';
  let rangeArgs = [fromSql, toSql];
  let rangeMeta = { from: fromSql, to: toSql };
  if (ymdOk(fromDayQ) && ymdOk(toDayQ)) {
    let d0 = fromDayQ;
    let d1 = toDayQ;
    if (d0 > d1) {
      const x = d0;
      d0 = d1;
      d1 = x;
    }
    startedAtWhere = 'DATE(started_at) >= ? AND DATE(started_at) <= ?';
    rangeArgs = [d0, d1];
    rangeMeta = { from: d0, to: d1, mode: 'calendar_day' };
  }

  let connection;
  try {
    connection = await mysql.createConnection(getMysqlConfig());

    const [[totals]] = await connection.execute(
      `SELECT
        COUNT(DISTINCT visitor_id) AS unique_visitors,
        COUNT(DISTINCT session_id) AS sessions,
        COUNT(*) AS pageviews
      FROM analytics_page_views
      WHERE ${startedAtWhere}`,
      rangeArgs
    );

    const [byPage] = await connection.execute(
      `SELECT
        path,
        COUNT(*) AS views,
        AVG(duration_ms) AS avg_duration_ms,
        SUM(CASE WHEN duration_ms IS NULL THEN 1 ELSE 0 END) AS pending_duration
      FROM analytics_page_views
      WHERE ${startedAtWhere}
      GROUP BY path
      ORDER BY views DESC
      LIMIT 80`,
      rangeArgs
    );

    const [sessionRows] = await connection.execute(
      `SELECT
        session_id,
        MAX(visitor_id) AS visitor_id,
        MAX(utm_source) AS utm_source,
        MAX(utm_medium) AS utm_medium,
        MAX(utm_campaign) AS utm_campaign,
        MAX(entry_referrer) AS entry_referrer
      FROM analytics_page_views
      WHERE ${startedAtWhere}
      GROUP BY session_id`,
      rangeArgs
    );

    const sourceMap = new Map();
    for (const row of sessionRows) {
      const label = analyticsTrafficSourceLabel(
        row.utm_source,
        row.utm_medium,
        row.utm_campaign,
        row.entry_referrer
      );
      const prev = sourceMap.get(label) || { label, sessions: 0, visitors: new Set() };
      prev.sessions += 1;
      if (row.visitor_id) prev.visitors.add(String(row.visitor_id));
      sourceMap.set(label, prev);
    }
    const bySource = Array.from(sourceMap.values())
      .map((s) => ({
        source: s.label,
        sessions: s.sessions,
        uniqueVisitors: s.visitors.size,
      }))
      .sort((a, b) => b.sessions - a.sessions);

    const [recent] = await connection.execute(
      `SELECT path, page_title, session_id, visitor_id, started_at, duration_ms, utm_source, entry_referrer
      FROM analytics_page_views
      WHERE ${startedAtWhere}
      ORDER BY started_at DESC
      LIMIT 100`,
      rangeArgs
    );

    return res.json({
      success: true,
      range: rangeMeta,
      totals: {
        uniqueVisitors: Number(totals.unique_visitors) || 0,
        sessions: Number(totals.sessions) || 0,
        pageviews: Number(totals.pageviews) || 0,
      },
      byPage: byPage.map((r) => ({
        path: r.path,
        views: Number(r.views) || 0,
        avgDurationMs: r.avg_duration_ms != null ? Number(r.avg_duration_ms) : null,
        pendingDurationCount: Number(r.pending_duration) || 0,
      })),
      bySource,
      recent: recent.map((r) => ({
        path: r.path,
        pageTitle: r.page_title,
        sessionId: r.session_id,
        visitorId: r.visitor_id,
        startedAt: r.started_at,
        durationMs: r.duration_ms != null ? Number(r.duration_ms) : null,
        utmSource: r.utm_source,
        entryReferrer: r.entry_referrer,
      })),
    });
  } catch (err) {
    console.error('analytics dashboard:', err.message);
    return res.status(500).json({ success: false, message: 'Could not load analytics' });
  } finally {
    if (connection) await connection.end();
  }
});

app.use((_req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

async function startServer() {
  await testDatabaseConnection();
  await ensureAnalyticsTables();
  await ensureDemoRequestsTable();
  await ensurePartnerInquiriesTable();
  await ensureBrochureDownloadsTable();
  await ensureCareerApplicationsTable();
  await ensureMeeraEnquiryFormTable();
  await ensureCouponsTable();
  await ensureBullsEyeOrdersCouponColumns();
  await ensureBravaConfirmedOrdersTable();
  await ensureBravaOrdersCouponColumns();
  if (!buildMailer()) {
    console.warn(
      '[email] SMTP not configured — no emails will send. Add to backend/.env e.g. BREVO_SMTP_HOST, BREVO_SMTP_USER, BREVO_SMTP_PASS (or SMTP_HOST / SMTP_USER / SMTP_PASS).'
    );
  } else {
    console.log('[email] SMTP transporter ready (customer +', getTeamInbox(), ')');
    await verifyMailerOnStartup();
  }

  const ap = String(process.env.ADMIN_PASSWORD || '').trim();
  if (ap && ap.length < 12) {
    console.warn('[admin] ADMIN_PASSWORD is short — use at least 12 characters in production.');
  }
  if (ap && getAdminJwtSecret().length < 32) {
    console.warn('[admin] ADMIN_JWT_SECRET should be long (32+ random bytes) in production.');
  }

  const server = app.listen(PORT, () => {
    console.log(`Backend running on http://127.0.0.1:${PORT}`);
  });

  server.on('error', (error) => {
    if (error && error.code === 'EADDRINUSE') {
      console.error(`Port ${PORT} is already in use. Backend is likely already running.`);
      process.exit(1);
    }
    throw error;
  });
}

startServer();

