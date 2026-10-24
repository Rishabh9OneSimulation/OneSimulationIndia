import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import SiteAnalyticsDashboard from './SiteAnalyticsDashboard';

const apiUrl = import.meta.env.VITE_API_URL;
const TOKEN_KEY = 'os_admin_jwt';
const IDLE_LOGOUT_NOTICE_KEY = 'os_admin_idle_notice';

const adminIdleMinutes = (() => {
  const n = Number(import.meta.env.VITE_ADMIN_IDLE_MINUTES);
  return Number.isFinite(n) && n > 0 ? n : 15;
})();

function useAdminIdleLogout(isLoggedIn, onIdleLogout) {
  const idleMs = adminIdleMinutes * 60 * 1000;
  const timerRef = useRef(null);
  const throttleRef = useRef(0);

  const armTimer = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    if (!isLoggedIn) return;
    timerRef.current = setTimeout(() => {
      sessionStorage.setItem(IDLE_LOGOUT_NOTICE_KEY, '1');
      onIdleLogout();
    }, idleMs);
  }, [isLoggedIn, idleMs, onIdleLogout]);

  useEffect(() => {
    if (!isLoggedIn) {
      if (timerRef.current) clearTimeout(timerRef.current);
      return;
    }
    armTimer();
    const bump = () => {
      const t = Date.now();
      if (t - throttleRef.current < 2000) return;
      throttleRef.current = t;
      armTimer();
    };
    const events = ['mousemove', 'mousedown', 'keydown', 'scroll', 'touchstart', 'wheel'];
    events.forEach((e) => window.addEventListener(e, bump, { passive: true }));
    const onVis = () => {
      if (document.visibilityState === 'visible') bump();
    };
    document.addEventListener('visibilitychange', onVis);
    return () => {
      events.forEach((e) => window.removeEventListener(e, bump));
      document.removeEventListener('visibilitychange', onVis);
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [isLoggedIn, armTimer]);
}

/** Calendar / API: do not select data before this day. */
const ADMIN_DATE_MIN = '2025-01-01';

/** Local YYYY-MM-DD — must match `<input type="date">` (using UTC from toISOString breaks presets in non-UTC zones). */
function ymdLocal(d) {
  const x = d instanceof Date ? d : new Date(d);
  const y = x.getFullYear();
  const m = String(x.getMonth() + 1).padStart(2, '0');
  const day = String(x.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function localTodayYmd() {
  return ymdLocal(new Date());
}

const DEFAULT_COL_PRIORITY = [
  'id',
  'created_at',
  'updated_at',
  'product_name',
  'customer_name',
  'email',
  'contact_number',
  'order_status',
  'razorpay_payment_id',
  'razorpay_order_id',
];

/** DB tables not listed as tabs (still in DB; admin API unchanged). Compare lowercase. */
const ADMIN_HIDDEN_TABLES = new Set(['handson_bookings', 'products', 'users']);

function isAdminTableHidden(tableName) {
  return ADMIN_HIDDEN_TABLES.has(String(tableName || '').toLowerCase());
}

/**
 * Show tab even when INFORMATION_SCHEMA omits it (e.g. table not created yet — panel shows API error + run SQL).
 * Names must match MySQL table name used by the backend.
 */
const ADMIN_ALWAYS_TAB_TABLES = [
  { name: 'bulls_eye_confirmed_orders', rowCount: null },
  { name: 'brava_confirmed_orders', rowCount: null },
];

/** Readable tab titles — exact DB name stays in the `title` tooltip. */
const TABLE_TAB_LABELS = {
  analytics_page_views: 'Page views',
  brochure_downloads: 'Brochure PDFs',
  career_applications: 'Job applications',
  demo_requests: 'Book a demo',
  meera_enquiry_form: 'MEERA enquiries',
  partner_inquiries: 'Partner leads',
  product_orders: 'Order form fills',
  bulls_eye_confirmed_orders: "Bull's Eye · paid",
  brava_confirmed_orders: "B.R.E.V.A · paid",
};

function getTableTabLabel(dbName) {
  const raw = String(dbName || '').trim();
  if (!raw) return 'Table';
  const key = raw.toLowerCase();
  if (TABLE_TAB_LABELS[key]) return TABLE_TAB_LABELS[key];
  return raw
    .split('_')
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(' ');
}

/** Row count for tab chips — backend sends exact COUNT(*) per table. */
function formatRowCountBadge(n) {
  if (n == null || !Number.isFinite(n)) return null;
  const rounded = Math.round(n);
  if (rounded >= 1_000_000) return `${(rounded / 1_000_000).toFixed(1)}M rows`;
  if (rounded >= 10_000) return `${(rounded / 1000).toFixed(1)}k rows`;
  if (rounded >= 1000) return `${Math.round(rounded / 1000)}k rows`;
  if (rounded === 0) return 'No rows yet';
  return `${rounded} rows`;
}

function IconChart({ className }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
    </svg>
  );
}

function IconTable({ className }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.375 19.5h17.25m-17.25 0a1.125 1.125 0 01-1.125-1.125V3.375m0 15.75v-2.25c0-.621.504-1.125 1.125-1.125m18.375 2.25v-2.25c0-.621-.504-1.125-1.125-1.125m-16.5 0V4.875c0-.621.504-1.125 1.125-1.125h9.75c.621 0 1.125.504 1.125 1.125v2.25m-12 0h12" />
    </svg>
  );
}

function IconSearch({ className }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
    </svg>
  );
}

function IconExcel({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="9" y1="13" x2="15" y2="17" />
      <line x1="15" y1="13" x2="9" y2="17" />
    </svg>
  );
}

function exportRowsToExcel(rows, tableName, rangeFrom, rangeTo, priorityColumns) {
  if (!rows || rows.length === 0) return;
  const allKeys = Object.keys(rows[0]);
  const keys = sortKeys(allKeys, priorityColumns || DEFAULT_COL_PRIORITY);

  const header = keys.map((k) => `"${String(k).replace(/"/g, '""')}"`).join(',');
  const lines = rows.map((row) =>
    keys
      .map((k) => {
        let val = row[k];
        if (val === null || val === undefined) return '""';
        if (typeof val === 'object') {
          try {
            val = JSON.stringify(val);
          } catch {
            val = String(val);
          }
        } else {
          val = String(val);
        }
        return `"${val.replace(/"/g, '""')}"`;
      })
      .join(',')
  );

  // Prepend UTF-8 Byte Order Mark (\uFEFF) so Excel natively recognizes UTF-8 formatting and characters
  const csvContent = '\uFEFF' + [header, ...lines].join('\r\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const cleanTable = String(tableName || 'leads').trim();
  const dateSuffix =
    rangeFrom && rangeTo
      ? `${rangeFrom}_to_${rangeTo}`
      : 'all_time';
  const fileDate = localTodayYmd();
  const filename = `${cleanTable}_${dateSuffix}_${fileDate}.csv`;

  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function sortKeys(keys, priority) {
  const set = new Set(priority.filter((k) => keys.includes(k)));
  const rest = keys.filter((k) => !set.has(k)).sort();
  return [...priority.filter((k) => set.has(k)), ...rest];
}

function AdminDataTable({ rows, title, subtitle, rowCount, priorityColumns, onExport }) {
  const keys = useMemo(() => {
    if (!rows || rows.length === 0) return [];
    const all = Object.keys(rows[0]);
    return sortKeys(all, priorityColumns || DEFAULT_COL_PRIORITY);
  }, [rows, priorityColumns]);

  if (!rows || rows.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-700 bg-slate-900/30 px-6 py-14 text-center">
        <p className="text-slate-500 text-sm">Is table mein abhi koi row nahi dikh rahi (ya limit ke andar kuch nahi).</p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/50 overflow-hidden shadow-lg shadow-black/20">
      <div className="px-5 py-4 border-b border-slate-800/80 bg-slate-900/80">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-slate-100 tracking-tight">{title}</h2>
            {subtitle ? (
              <p className="text-slate-500 text-xs mt-1.5 font-mono leading-relaxed">{subtitle}</p>
            ) : null}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {onExport && (
              <button
                type="button"
                onClick={onExport}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600/90 hover:bg-emerald-500 border border-emerald-500/80 px-3 py-1.5 text-xs font-semibold text-white shadow-sm transition-colors cursor-pointer"
                title="Download spreadsheet formatted for Excel (.csv)"
              >
                <IconExcel className="h-3.5 w-3.5" />
                <span>Export to Excel</span>
              </button>
            )}
            {rowCount != null ? (
              <span className="shrink-0 rounded-full bg-slate-800 border border-slate-700 px-3 py-1 text-xs font-medium text-slate-300 tabular-nums">
                {rowCount} row{rowCount !== 1 ? 's' : ''} shown
              </span>
            ) : null}
          </div>
        </div>
      </div>
      <div className="overflow-x-auto max-h-[min(70vh,720px)] overflow-y-auto [scrollbar-width:thin] [scrollbar-color:rgba(71,85,105,0.6)_transparent]">
        <table className="w-full text-xs md:text-sm">
          <thead className="sticky top-0 z-10 text-left shadow-sm shadow-slate-950/40">
            <tr className="bg-slate-800/95 backdrop-blur-sm text-slate-300">
              {keys.map((k) => (
                <th key={k} className="px-3 py-3 font-semibold whitespace-nowrap text-[11px] uppercase tracking-wider text-slate-400 border-b border-slate-700/80">
                  {k.replace(/_/g, ' ')}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/80">
            {rows.map((row, i) => (
              <tr
                key={i}
                className="border-0 align-top bg-slate-950/20 hover:bg-cyan-950/15 transition-colors"
              >
                {keys.map((k) => {
                  let v = row[k];
                  if (v != null && typeof v === 'object') {
                    try {
                      v = JSON.stringify(v);
                    } catch {
                      v = String(v);
                    }
                  }
                  const s = v == null ? '—' : String(v);
                  const long = s.length > 120;
                  return (
                    <td
                      key={k}
                      className="px-3 py-2.5 text-slate-200 max-w-56 md:max-w-xs"
                      title={long ? s : undefined}
                    >
                      <span className={long ? 'line-clamp-3' : ''}>{long ? `${s.slice(0, 160)}…` : s}</span>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function AdminDbTablePanel({ token, tableName, rangeFrom, rangeTo }) {
  const [payload, setPayload] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const load = useCallback(async () => {
    if (!apiUrl || !token || !tableName) return;
    setLoading(true);
    setError('');
    try {
      const q = new URLSearchParams({ limit: '500' });
      const active = Boolean(String(rangeFrom || '').trim() && String(rangeTo || '').trim());
      if (active) {
        q.set('from', new Date(`${rangeFrom}T00:00:00`).toISOString());
        q.set('to', new Date(`${rangeTo}T23:59:59.999`).toISOString());
        q.set('fromDay', String(rangeFrom).trim());
        q.set('toDay', String(rangeTo).trim());
      } else {
        q.set('allTime', '1');
      }
      const res = await fetch(
        `${apiUrl}/api/admin/meta/table/${encodeURIComponent(tableName)}/rows?${q}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setPayload(null);
        setError(json.message || `Failed (${res.status})`);
        return;
      }
      setPayload(json);
    } catch (e) {
      setPayload(null);
      setError(e.message || 'Network error');
    } finally {
      setLoading(false);
    }
  }, [token, tableName, rangeFrom, rangeTo]);

  useEffect(() => {
    load();
  }, [load]);

  const rows = payload && payload.success ? payload.rows : null;
  const orderBy = payload && payload.orderBy;
  const df = payload && payload.dateFilter;
  const n = rows ? rows.length : null;

  const subtitleParts = [];
  if (orderBy) subtitleParts.push(`Sort: ${orderBy}`);
  if (df?.applied) {
    subtitleParts.push(`Filtered by ${df.column}: ${df.from} … ${df.to}`);
  } else if (df?.reason === 'no_datetime_column') {
    subtitleParts.push('No date/time column — latest rows (date filter N/A)');
  } else if (df?.reason === 'all_time') {
    subtitleParts.push('All time (no date filter)');
  }

  const handleExport = useCallback(() => {
    if (!rows || rows.length === 0) return;
    exportRowsToExcel(rows, tableName, rangeFrom, rangeTo, DEFAULT_COL_PRIORITY);
  }, [rows, tableName, rangeFrom, rangeTo]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={load}
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600/80 px-4 py-2.5 text-sm font-medium text-white disabled:opacity-50 shadow-sm transition-colors cursor-pointer"
        >
          {loading ? (
            <>
              <span className="h-4 w-4 border-2 border-slate-400 border-t-transparent rounded-full animate-spin" />
              Loading…
            </>
          ) : (
            <>Refresh data</>
          )}
        </button>

        <button
          type="button"
          onClick={handleExport}
          disabled={!rows || rows.length === 0 || loading}
          className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 border border-emerald-500/80 px-4 py-2.5 text-sm font-medium text-white disabled:opacity-40 disabled:hover:bg-emerald-600 shadow-sm transition-all cursor-pointer"
          title={rows && rows.length ? `Export ${rows.length} records to Excel (.csv)` : 'No records available to export'}
        >
          <IconExcel className="h-4 w-4 shrink-0" />
          <span>Export to Excel{rows && rows.length ? ` (${rows.length})` : ''}</span>
        </button>
      </div>
      {error ? (
        <p className="text-sm text-red-300 border border-red-900/50 bg-red-950/40 rounded-xl px-4 py-3">{error}</p>
      ) : null}
      <AdminDataTable
        rows={rows}
        title={getTableTabLabel(tableName)}
        subtitle={subtitleParts.length ? subtitleParts.join(' · ') : undefined}
        rowCount={n}
        priorityColumns={DEFAULT_COL_PRIORITY}
        onExport={rows && rows.length > 0 ? handleExport : undefined}
      />
    </div>
  );
}

function AdminLogin({ onLoggedIn }) {
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [idleNotice, setIdleNotice] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem(IDLE_LOGOUT_NOTICE_KEY)) {
      sessionStorage.removeItem(IDLE_LOGOUT_NOTICE_KEY);
      setIdleNotice(true);
    }
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    if (!apiUrl) {
      setError('VITE_API_URL missing in app .env');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`${apiUrl}/api/admin/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: username.trim(), password }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.token) {
        setError(json.message || (res.status === 429 ? 'Too many attempts. Wait and try again.' : 'Login failed'));
        return;
      }
      sessionStorage.setItem(TOKEN_KEY, json.token);
      onLoggedIn(json.token);
    } catch (err) {
      setError(err.message || 'Network error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center px-4 pt-20 pb-12">
      <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900/70 p-8 shadow-xl">
        <h1 className="text-xl font-semibold bg-linear-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent mb-1">
          Admin
        </h1>
        <p className="text-slate-400 text-sm mb-6">Analytics aur database tables (har table alag tab).</p>
        {idleNotice ? (
          <div className="mb-4 text-cyan-100 text-sm border border-cyan-800/50 rounded-lg px-3 py-2 bg-cyan-950/35">
            Session ended after {adminIdleMinutes} minutes of inactivity. Sign in again to continue.
          </div>
        ) : null}
        {!apiUrl && (
          <div className="mb-4 text-amber-200 text-sm border border-amber-900/50 rounded-lg px-3 py-2 bg-amber-950/30">
            Set <code className="text-amber-100">VITE_API_URL</code> in app <code className="text-amber-100">.env</code>.
          </div>
        )}
        <form onSubmit={submit} className="space-y-4">
          <label className="block text-sm">
            <span className="text-slate-400">Username</span>
            <input
              type="text"
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="mt-1 w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-slate-100"
            />
          </label>
          <label className="block text-sm">
            <span className="text-slate-400">Password</span>
            <input
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-slate-100"
            />
          </label>
          {error ? <p className="text-sm text-red-400">{error}</p> : null}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-linear-to-r from-cyan-600 to-violet-600 hover:from-cyan-500 hover:to-violet-500 disabled:opacity-50 py-2.5 text-sm font-medium text-white"
          >
            {loading ? 'Signing in…' : 'Sign in'}
          </button>
        </form>
        <p className="mt-6 text-center text-slate-500 text-sm">
          <Link to="/" className="text-cyan-400 hover:text-cyan-300">
            ← Back to site
          </Link>
        </p>
      </div>
    </div>
  );
}

export default function AdminPortal() {
  const [token, setToken] = useState(() => sessionStorage.getItem(TOKEN_KEY) || '');
  const [tab, setTab] = useState('analytics');
  const [dbTables, setDbTables] = useState([]);
  const [tablesError, setTablesError] = useState('');
  const [tablesLoading, setTablesLoading] = useState(false);
  const [tableFilter, setTableFilter] = useState('');
  /** Single object so 7d / 30d presets always commit From+To together (no half-updated range). */
  const [adminDates, setAdminDates] = useState({ from: '', to: '' });
  const scrollRef = useRef(null);

  const rangeFrom = adminDates.from;
  const rangeTo = adminDates.to;

  const todayYmd = localTodayYmd();
  const dateFromMax =
    rangeTo && rangeTo <= todayYmd ? rangeTo : todayYmd;
  const dateToMin =
    rangeFrom && rangeFrom >= ADMIN_DATE_MIN ? rangeFrom : ADMIN_DATE_MIN;

  const setRangePresetDays = (days) => {
    const to = new Date();
    let from = new Date(to.getTime() - days * 86400000);
    const minStart = new Date(`${ADMIN_DATE_MIN}T00:00:00`);
    if (from < minStart) from = minStart;
    setAdminDates({ from: ymdLocal(from), to: ymdLocal(to) });
  };

  const mergedDbTables = useMemo(() => {
    const list = Array.isArray(dbTables) ? dbTables.map((t) => ({ ...t })) : [];
    const have = new Set(list.map((t) => String(t.name)));
    for (const stub of ADMIN_ALWAYS_TAB_TABLES) {
      if (stub?.name && !have.has(stub.name)) {
        list.push({ name: stub.name, rowCount: stub.rowCount ?? null });
        have.add(stub.name);
      }
    }
    list.sort((a, b) => String(a.name).localeCompare(String(b.name)));
    return list;
  }, [dbTables]);

  const visibleDbTables = useMemo(
    () => mergedDbTables.filter((t) => !isAdminTableHidden(t.name)),
    [mergedDbTables],
  );

  const filteredTables = useMemo(() => {
    const q = tableFilter.trim().toLowerCase();
    if (!q) return visibleDbTables;
    return visibleDbTables.filter((t) => t.name.toLowerCase().includes(q));
  }, [visibleDbTables, tableFilter]);

  const logout = useCallback(() => {
    sessionStorage.removeItem(TOKEN_KEY);
    setToken('');
    setDbTables([]);
    setTab('analytics');
    setTableFilter('');
    setAdminDates({ from: '', to: '' });
  }, []);

  useAdminIdleLogout(Boolean(token), logout);

  useEffect(() => {
    if (!token || !apiUrl) return;
    let cancelled = false;
    (async () => {
      setTablesLoading(true);
      setTablesError('');
      try {
        const res = await fetch(`${apiUrl}/api/admin/meta/tables`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const json = await res.json().catch(() => ({}));
        if (cancelled) return;
        if (!res.ok) {
          setDbTables([]);
          setTablesError(json.message || `Could not list tables (${res.status})`);
          return;
        }
        setDbTables(Array.isArray(json.tables) ? json.tables : []);
      } catch (e) {
        if (!cancelled) {
          setDbTables([]);
          setTablesError(e.message || 'Network error');
        }
      } finally {
        if (!cancelled) setTablesLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [token]);

  useEffect(() => {
    if (tab.startsWith('db:')) {
      const name = tab.slice(3);
      if (isAdminTableHidden(name)) setTab('analytics');
    }
  }, [tab]);

  useEffect(() => {
    const t = requestAnimationFrame(() => {
      const root = scrollRef.current;
      if (!root) return;
      const active = root.querySelector('[data-admin-tab-active="true"]');
      active?.scrollIntoView({ inline: 'center', behavior: 'smooth', block: 'nearest' });
    });
    return () => cancelAnimationFrame(t);
  }, [tab]);

  if (!token) {
    return <AdminLogin onLoggedIn={setToken} />;
  }

  const activeTable = tab.startsWith('db:') ? tab.slice(3) : null;
  const panelTable =
    activeTable && !isAdminTableHidden(activeTable) ? activeTable : null;
  const showTableSearch = visibleDbTables.length > 3;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-14">
      <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-slate-950/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-xl sm:text-2xl font-semibold text-slate-50 tracking-tight">Admin</h1>
            <p className="text-slate-500 text-xs sm:text-sm mt-0.5">
              Analytics · {visibleDbTables.length} table{visibleDbTables.length !== 1 ? 's' : ''} · max 500 rows / tab
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              to="/"
              className="rounded-xl border border-slate-600/80 bg-slate-900/50 px-4 py-2 text-sm font-medium text-slate-200 hover:bg-slate-800 hover:border-slate-500 transition-colors"
            >
              Website
            </Link>
            <button
              type="button"
              onClick={logout}
              className="rounded-xl border border-red-900/50 bg-red-950/25 px-4 py-2 text-sm font-medium text-red-200 hover:bg-red-950/45 transition-colors"
            >
              Log out
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 pt-5">
        {tablesError ? (
          <p className="text-sm text-amber-200 border border-amber-900/40 bg-amber-950/25 rounded-xl px-4 py-3 mb-4">
            {tablesError}
          </p>
        ) : null}

        <div className="sticky top-[4.5rem] z-30 mb-4 -mx-1">
          <div className="rounded-2xl border border-slate-800/90 bg-slate-900/75 backdrop-blur-md shadow-xl shadow-black/25 overflow-hidden">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 px-4 py-3 border-b border-slate-800/70 bg-slate-900/50">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <span className="hidden sm:inline">Tabs</span>
                {tablesLoading ? (
                  <span className="text-slate-600 normal-case font-normal">Loading tables…</span>
                ) : (
                  <span className="text-slate-600 normal-case font-normal">
                    {filteredTables.length === visibleDbTables.length
                      ? `${visibleDbTables.length} tables · grid wrap (no sideways scroll)`
                      : `${filteredTables.length} of ${visibleDbTables.length} tables`}
                  </span>
                )}
              </div>
              {showTableSearch ? (
                <label className="relative flex items-center gap-2 sm:max-w-xs w-full sm:w-auto">
                  <IconSearch className="absolute left-3 h-4 w-4 text-slate-500 pointer-events-none" />
                  <input
                    type="search"
                    value={tableFilter}
                    onChange={(e) => setTableFilter(e.target.value)}
                    placeholder="Filter tables…"
                    className="w-full rounded-xl border border-slate-700 bg-slate-950/80 pl-9 pr-3 py-2 text-sm text-slate-100 placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-cyan-600/40 focus:border-cyan-700/50"
                  />
                </label>
              ) : null}
            </div>

            <div
              ref={scrollRef}
              className="grid gap-2 p-3 [grid-template-columns:repeat(auto-fill,minmax(7.25rem,1fr))] sm:[grid-template-columns:repeat(auto-fill,minmax(8.5rem,1fr))] md:[grid-template-columns:repeat(auto-fill,minmax(9.5rem,1fr))]"
            >
              <button
                type="button"
                data-admin-tab-active={tab === 'analytics' ? 'true' : undefined}
                onClick={() => setTab('analytics')}
                className={[
                  'flex flex-col items-center justify-center gap-1 min-h-[3.5rem] rounded-xl px-2 py-2 text-[11px] font-semibold leading-tight transition-all border text-center',
                  tab === 'analytics'
                    ? 'border-cyan-500/60 bg-gradient-to-br from-cyan-950/80 to-slate-900 text-cyan-100 shadow-md shadow-cyan-950/30'
                    : 'border-slate-700/50 bg-slate-900/40 text-slate-400 hover:text-slate-200 hover:bg-slate-800/70 hover:border-slate-600',
                ].join(' ')}
              >
                <IconChart className="h-3.5 w-3.5 opacity-90 shrink-0" />
                <span className="line-clamp-2 break-words">Analytics</span>
              </button>

              {filteredTables.length === 0 && !tablesLoading && visibleDbTables.length > 0 ? (
                <p className="col-span-full text-slate-500 text-sm py-3 px-2 text-center">
                  Koi table match nahi — filter clear karo.
                </p>
              ) : null}

              {filteredTables.map((t) => {
                const id = `db:${t.name}`;
                const isActive = tab === id;
                const label = getTableTabLabel(t.name);
                const countLabel = formatRowCountBadge(t.rowCount ?? t.approxRows);
                const tip = [t.name, countLabel].filter(Boolean).join(' · ');
                return (
                  <button
                    key={t.name}
                    type="button"
                    data-admin-tab-active={isActive ? 'true' : undefined}
                    onClick={() => setTab(id)}
                    title={tip}
                    className={[
                      'flex flex-col items-center justify-center gap-1 min-h-[3.5rem] rounded-xl px-2 py-2 text-[11px] font-medium leading-tight transition-all border text-center',
                      isActive
                        ? 'border-violet-500/55 bg-gradient-to-br from-violet-950/70 to-slate-900 text-violet-100 shadow-md shadow-violet-950/25'
                        : 'border-slate-700/50 bg-slate-900/40 text-slate-400 hover:text-slate-200 hover:bg-slate-800/70 hover:border-slate-600',
                    ].join(' ')}
                  >
                    <IconTable className="h-3.5 w-3.5 shrink-0 opacity-80" />
                    <span className="line-clamp-3 break-words hyphens-auto w-full">{label}</span>
                    {countLabel ? (
                      <span
                        className={[
                          'rounded px-1 py-0.5 text-[9px] font-semibold tabular-nums leading-none',
                          isActive ? 'bg-violet-800/50 text-violet-200' : 'bg-slate-800/80 text-slate-500',
                        ].join(' ')}
                      >
                        {countLabel}
                      </span>
                    ) : null}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-slate-800/80 bg-slate-900/50 px-3 py-3 sm:px-4 mb-5 space-y-2">
          <p className="text-xs text-slate-500 leading-relaxed max-w-3xl">
            <span className="text-slate-400 font-medium">Dates (optional).</span> Leave both empty for{' '}
            <span className="text-slate-300">all data</span> (tables: latest 500 rows; analytics since {ADMIN_DATE_MIN}
            ). Set both dates or tap 7d / 30d / 90d — analytics and tables update automatically.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <span className="text-xs font-medium text-slate-400 shrink-0">From → To</span>
            <div className="flex flex-wrap items-center gap-2">
              <input
                type="date"
                value={rangeFrom}
                min={ADMIN_DATE_MIN}
                max={dateFromMax}
                onChange={(e) => setAdminDates((prev) => ({ ...prev, from: e.target.value }))}
                aria-label="From date"
                className="rounded-lg border border-slate-700 bg-slate-950 px-2 py-1.5 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-cyan-600/35"
              />
              <span className="text-slate-600 text-sm">→</span>
              <input
                type="date"
                value={rangeTo}
                min={dateToMin}
                max={todayYmd}
                onChange={(e) => setAdminDates((prev) => ({ ...prev, to: e.target.value }))}
                aria-label="To date"
                className="rounded-lg border border-slate-700 bg-slate-950 px-2 py-1.5 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-cyan-600/35"
              />
              <div className="flex flex-wrap gap-1.5">
                {[7, 30, 90].map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setRangePresetDays(d)}
                    className="rounded-lg border border-slate-600 bg-slate-800/70 px-2 py-1 text-xs font-medium text-slate-300 hover:bg-slate-700 hover:text-white"
                  >
                    {d}d
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setAdminDates({ from: '', to: '' })}
                  className="rounded-lg border border-slate-600 bg-slate-800/70 px-2 py-1 text-xs font-medium text-slate-400 hover:text-slate-100"
                >
                  All data
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="pb-8">
          {/* Keep mounted so date presets refetch analytics even when a DB tab is open. */}
          <div className={tab === 'analytics' ? '' : 'hidden'} aria-hidden={tab !== 'analytics'}>
            <SiteAnalyticsDashboard
              embedded
              adminToken={token}
              externalRangeFrom={rangeFrom}
              externalRangeTo={rangeTo}
            />
          </div>
          {panelTable ? (
            <AdminDbTablePanel
              token={token}
              tableName={panelTable}
              rangeFrom={rangeFrom}
              rangeTo={rangeTo}
            />
          ) : null}
        </div>
      </div>
    </div>
  );
}
