import { useCallback, useEffect, useMemo, useState } from 'react';

const apiUrl = import.meta.env.VITE_API_URL;
const SECRET_STORAGE = 'os_site_analytics_secret';

/** Match admin portal: calendars cannot go before this day. */
const ANALYTICS_DATE_MIN = '2025-01-01';

function formatDuration(ms) {
  if (ms == null || Number.isNaN(ms)) return '—';
  const s = ms / 1000;
  if (s < 60) return `${s.toFixed(1)} s`;
  const m = Math.floor(s / 60);
  const r = s - m * 60;
  return `${m}m ${r.toFixed(0)}s`;
}

function ymdLocal(d) {
  const x = d instanceof Date ? d : new Date(d);
  const y = x.getFullYear();
  const m = String(x.getMonth() + 1).padStart(2, '0');
  const day = String(x.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function defaultDateRange() {
  const to = new Date();
  const from = new Date(to.getTime() - 30 * 86400000);
  const minStart = new Date(`${ANALYTICS_DATE_MIN}T00:00:00`);
  const fromUse = from < minStart ? minStart : from;
  return {
    fromStr: ymdLocal(fromUse),
    toStr: ymdLocal(to),
  };
}

export default function SiteAnalyticsDashboard({
  adminToken = null,
  embedded = false,
  /** When set (admin portal), these override local From/To for API calls. YYYY-MM-DD */
  externalRangeFrom = null,
  externalRangeTo = null,
}) {
  const { fromStr: defaultFrom, toStr: defaultTo } = useMemo(() => defaultDateRange(), []);
  const [fromDate, setFromDate] = useState(defaultFrom);
  const [toDate, setToDate] = useState(defaultTo);
  const [secret, setSecret] = useState(() => sessionStorage.getItem(SECRET_STORAGE) || '');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [data, setData] = useState(null);

  const adminTokenActive = Boolean(adminToken && String(adminToken).trim());
  /** Admin portal: bar dates drive analytics + tables; empty = all data since ANALYTICS_DATE_MIN. */
  const useAdminBarRange = embedded && adminTokenActive;
  const extFrom = String(externalRangeFrom ?? '').trim();
  const extTo = String(externalRangeTo ?? '').trim();
  const adminCustomRange = Boolean(extFrom && extTo);
  const fromEffective = useAdminBarRange
    ? adminCustomRange
      ? extFrom
      : ANALYTICS_DATE_MIN
    : fromDate;
  const toEffective = useAdminBarRange
    ? adminCustomRange
      ? extTo
      : ymdLocal(new Date())
    : toDate;

  const todayYmd = ymdLocal(new Date());
  const fromPickerMax = toDate <= todayYmd ? toDate : todayYmd;
  const toPickerMin = fromDate >= ANALYTICS_DATE_MIN ? fromDate : ANALYTICS_DATE_MIN;

  const load = useCallback(async () => {
    if (!apiUrl) {
      setError('VITE_API_URL is not set (app .env).');
      return;
    }
    const bearer = adminToken && String(adminToken).trim();
    const trimmedSecret = secret.trim();
    if (!bearer && !trimmedSecret) {
      setError('Enter the analytics secret from backend ANALYTICS_SECRET.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const fromIso = new Date(`${fromEffective}T00:00:00`).toISOString();
      const toIso = new Date(`${toEffective}T23:59:59.999`).toISOString();
      const q = new URLSearchParams({ from: fromIso, to: toIso });
      const ymd = (s) => /^\d{4}-\d{2}-\d{2}$/.test(String(s || '').trim());
      if (ymd(fromEffective) && ymd(toEffective)) {
        q.set('fromDay', String(fromEffective).trim());
        q.set('toDay', String(toEffective).trim());
      }
      const headers = {};
      if (bearer) headers.Authorization = `Bearer ${bearer}`;
      else headers['X-Analytics-Secret'] = trimmedSecret;
      const res = await fetch(`${apiUrl}/api/analytics/dashboard?${q}`, { headers });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setData(null);
        setError(json.message || `Request failed (${res.status})`);
        return;
      }
      if (!bearer) sessionStorage.setItem(SECRET_STORAGE, trimmedSecret);
      setData(json);
    } catch (e) {
      setData(null);
      setError(e.message || 'Network error');
    } finally {
      setLoading(false);
    }
  }, [apiUrl, adminToken, secret, fromEffective, toEffective]);

  useEffect(() => {
    if (!embedded || !adminTokenActive || !apiUrl) return;
    void load();
  }, [
    embedded,
    adminTokenActive,
    apiUrl,
    externalRangeFrom,
    externalRangeTo,
    fromEffective,
    toEffective,
    load,
  ]);

  return (
    <div
      className={
        embedded ? 'text-slate-100' : 'min-h-screen bg-slate-950 text-slate-100 pt-24 pb-16 px-4'
      }
    >
      <div className={embedded ? '' : 'max-w-6xl mx-auto'}>
        {!embedded && (
          <>
            <h1 className="text-2xl font-semibold tracking-tight mb-1 bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">
              Site analytics
            </h1>
            <p className="text-slate-400 text-sm mb-8">
              Traffic sources (UTM + referrer), pages, and time on page. Uses anonymous visitor ids — not
              logged-in names.
            </p>
          </>
        )}

        {!apiUrl && (
          <div className="rounded-lg border border-amber-900/60 bg-amber-950/40 px-4 py-3 text-amber-200 text-sm mb-6">
            Set <code className="text-amber-100">VITE_API_URL</code> in <code className="text-amber-100">app/.env</code> to
            match your backend (same as checkout).
          </div>
        )}

        <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-6 mb-8 space-y-4">
          {useAdminBarRange ? (
            <p className="text-slate-500 text-sm">
              {adminCustomRange ? (
                <>
                  Filtered:{' '}
                  <span className="text-slate-300 font-mono">
                    {extFrom} → {extTo}
                  </span>{' '}
                  · analytics + tables
                </>
              ) : (
                <>
                  All data:{' '}
                  <span className="text-slate-300 font-mono">
                    {ANALYTICS_DATE_MIN} → {ymdLocal(new Date())}
                  </span>{' '}
                  · analytics + tables
                </>
              )}
            </p>
          ) : null}
          <div
            className={
              useAdminBarRange && embedded
                ? 'hidden'
                : `grid grid-cols-1 sm:grid-cols-2 gap-4 ${embedded ? '' : 'lg:grid-cols-4'}`
            }
          >
            <label className="flex flex-col gap-1 text-sm">
              <span className="text-slate-400">From</span>
              <input
                type="date"
                value={fromDate}
                min={ANALYTICS_DATE_MIN}
                max={fromPickerMax}
                onChange={(e) => setFromDate(e.target.value)}
                className="rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-slate-100"
              />
            </label>
            <label className="flex flex-col gap-1 text-sm">
              <span className="text-slate-400">To</span>
              <input
                type="date"
                value={toDate}
                min={toPickerMin}
                max={todayYmd}
                onChange={(e) => setToDate(e.target.value)}
                className="rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-slate-100"
              />
            </label>
            {!embedded && (
              <label className="flex flex-col gap-1 text-sm sm:col-span-2 lg:col-span-2">
                <span className="text-slate-400">
                  Secret (<code className="text-cyan-300/90">ANALYTICS_SECRET</code> from backend .env)
                </span>
                <input
                  type="password"
                  autoComplete="off"
                  value={secret}
                  onChange={(e) => setSecret(e.target.value)}
                  placeholder="••••••••"
                  className="rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-slate-100"
                />
              </label>
            )}
          </div>
          <button
            type="button"
            onClick={load}
            disabled={loading}
            className="rounded-lg bg-gradient-to-r from-cyan-600 to-violet-600 hover:from-cyan-500 hover:to-violet-500 disabled:opacity-50 px-5 py-2.5 text-sm font-medium text-white"
          >
            {loading ? 'Loading…' : 'Load report'}
          </button>
          {error && (
            <p className="text-sm text-red-400 border border-red-900/50 bg-red-950/30 rounded-lg px-3 py-2">
              {error}
            </p>
          )}
        </div>

        {data && data.success && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
              {[
                { label: 'Unique visitors', value: data.totals.uniqueVisitors },
                { label: 'Sessions', value: data.totals.sessions },
                { label: 'Page views', value: data.totals.pageviews },
              ].map((c) => (
                <div
                  key={c.label}
                  className="rounded-xl border border-slate-800 bg-slate-900/60 px-5 py-4"
                >
                  <div className="text-slate-400 text-xs uppercase tracking-wide">{c.label}</div>
                  <div className="text-2xl font-semibold mt-1 tabular-nums">{c.value}</div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
              <section className="rounded-xl border border-slate-800 bg-slate-900/40 overflow-hidden">
                <h2 className="text-lg font-medium px-4 py-3 border-b border-slate-800">
                  Traffic source (per session)
                </h2>
                <div className="overflow-x-auto max-h-[420px] overflow-y-auto">
                  <table className="w-full text-sm">
                    <thead className="sticky top-0 bg-slate-900 text-slate-400 text-left">
                      <tr>
                        <th className="px-4 py-2 font-medium">Source</th>
                        <th className="px-4 py-2 font-medium text-right">Sessions</th>
                        <th className="px-4 py-2 font-medium text-right">Visitors</th>
                      </tr>
                    </thead>
                    <tbody>
                      {(data.bySource || []).map((row) => (
                        <tr key={row.source} className="border-t border-slate-800/80">
                          <td className="px-4 py-2 text-slate-200 max-w-[14rem] truncate" title={row.source}>
                            {row.source}
                          </td>
                          <td className="px-4 py-2 text-right tabular-nums">{row.sessions}</td>
                          <td className="px-4 py-2 text-right tabular-nums">{row.uniqueVisitors}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              <section className="rounded-xl border border-slate-800 bg-slate-900/40 overflow-hidden">
                <h2 className="text-lg font-medium px-4 py-3 border-b border-slate-800">Pages</h2>
                <div className="overflow-x-auto max-h-[420px] overflow-y-auto">
                  <table className="w-full text-sm">
                    <thead className="sticky top-0 bg-slate-900 text-slate-400 text-left">
                      <tr>
                        <th className="px-4 py-2 font-medium">Path</th>
                        <th className="px-4 py-2 font-medium text-right">Views</th>
                        <th className="px-4 py-2 font-medium text-right">Avg time</th>
                      </tr>
                    </thead>
                    <tbody>
                      {(data.byPage || []).map((row) => (
                        <tr key={row.path} className="border-t border-slate-800/80">
                          <td className="px-4 py-2 font-mono text-xs text-cyan-200/90 max-w-[18rem] truncate" title={row.path}>
                            {row.path}
                          </td>
                          <td className="px-4 py-2 text-right tabular-nums">{row.views}</td>
                          <td className="px-4 py-2 text-right text-slate-300 tabular-nums">
                            {formatDuration(row.avgDurationMs)}
                            {row.pendingDurationCount > 0 ? (
                              <span className="text-slate-500 text-xs block">
                                {row.pendingDurationCount} open / short visit
                              </span>
                            ) : null}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </div>

            <section className="rounded-xl border border-slate-800 bg-slate-900/40 overflow-hidden">
              <h2 className="text-lg font-medium px-4 py-3 border-b border-slate-800">
                Recent page views
              </h2>
              <div className="overflow-x-auto max-h-[480px] overflow-y-auto">
                <table className="w-full text-sm">
                  <thead className="sticky top-0 bg-slate-900 text-slate-400 text-left">
                    <tr>
                      <th className="px-4 py-2 font-medium">Time (server)</th>
                      <th className="px-4 py-2 font-medium">Path</th>
                      <th className="px-4 py-2 font-medium text-right">Duration</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(data.recent || []).map((row, i) => (
                      <tr key={`${row.sessionId}-${row.startedAt}-${i}`} className="border-t border-slate-800/80">
                        <td className="px-4 py-2 text-slate-400 whitespace-nowrap text-xs">
                          {row.startedAt ? String(row.startedAt) : '—'}
                        </td>
                        <td className="px-4 py-2 font-mono text-xs max-w-md truncate" title={row.path}>
                          {row.path}
                        </td>
                        <td className="px-4 py-2 text-right tabular-nums text-slate-300">
                          {formatDuration(row.durationMs)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </>
        )}
      </div>
    </div>
  );
}
