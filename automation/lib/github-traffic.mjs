// [2026-12-27 06:34 PM Johnny Chu - Chu Hoàng Anh] D2A-P0-2 — GitHub Traffic history beyond the 14-day API window (DE05, DE06).
//   The API returns a rolling 14-day window; the same day appears in up to 14 fetches and today's count is still growing. mergeDays keeps ONE row
//   per UTC day: the newest fetch wins, and a day fetched while it was still "today" stays `partial` until a later fetch covers it.
//   Daily `uniques` cannot be summed into unique visitors over a period — the 14-day `window.uniques` is stored separately for that.
//   Freshness: a history is stale when its last fetch is older than STALE_HOURS. Pure functions; fetching is in automation/github-traffic/run.mjs.

export const SCHEMA = 'opensilk_github_traffic@1';
export const STALE_HOURS = 36;
export const POPULAR_KEEP = 90;

const day = (iso) => String(iso).slice(0, 10);

/** API payloads → one fetch record. views/clones: {count, uniques, views|clones:[{timestamp,count,uniques}]}; referrers/paths: arrays. */
export function fetchRecord({ views, clones, referrers = [], paths = [] }, fetchedAt) {
  const today = day(fetchedAt);
  const days = new Map();
  const put = (rows, kind) => {
    for (const r of rows ?? []) {
      const d = day(r.timestamp);
      const row = days.get(d) ?? { date: d, views: 0, view_uniques: 0, clones: 0, clone_uniques: 0 };
      row[kind] = r.count;
      row[kind === 'views' ? 'view_uniques' : 'clone_uniques'] = r.uniques;
      days.set(d, row);
    }
  };
  put(views?.views, 'views');
  put(clones?.clones, 'clones');
  return {
    fetched_at: fetchedAt,
    days: [...days.values()].map((r) => ({ ...r, partial: r.date === today })).sort((a, b) => a.date.localeCompare(b.date)),
    window: {
      views: views?.count ?? null, view_uniques: views?.uniques ?? null,
      clones: clones?.count ?? null, clone_uniques: clones?.uniques ?? null,
    },
    referrers: referrers.map((r) => ({ referrer: r.referrer, count: r.count, uniques: r.uniques })),
    paths: paths.map((p) => ({ path: p.path, count: p.count, uniques: p.uniques })),
  };
}

/** Merge a fetch record into a repo history. Newest fetch wins per day; older fetches never overwrite newer ones. */
export function mergeHistory(history, record, repo) {
  const h = history ?? { schema: SCHEMA, repo, days: [], windows: [], popular: [] };
  const byDate = new Map(h.days.map((d) => [d.date, d]));
  for (const d of record.days) {
    const old = byDate.get(d.date);
    if (!old || old.fetched_at <= record.fetched_at) byDate.set(d.date, { ...d, fetched_at: record.fetched_at });
  }
  const windows = [...h.windows.filter((w) => w.fetched_at !== record.fetched_at), { fetched_at: record.fetched_at, ...record.window }]
    .sort((a, b) => a.fetched_at.localeCompare(b.fetched_at));
  const popular = [...h.popular.filter((p) => day(p.fetched_at) !== day(record.fetched_at)),
    { fetched_at: record.fetched_at, referrers: record.referrers, paths: record.paths }]
    .sort((a, b) => a.fetched_at.localeCompare(b.fetched_at)).slice(-POPULAR_KEEP);
  return {
    schema: SCHEMA, repo,
    last_fetched_at: [h.last_fetched_at, record.fetched_at].filter(Boolean).sort().at(-1),
    days: [...byDate.values()].sort((a, b) => a.date.localeCompare(b.date)),
    windows, popular,
  };
}

/** Freshness of a history at `now`: { stale, hours } — no history ⇒ stale with hours null (UNKNOWN, never 0). */
export function freshness(history, now) {
  if (!history?.last_fetched_at) return { stale: true, hours: null };
  const hours = (Date.parse(now) - Date.parse(history.last_fetched_at)) / 3_600_000;
  return { stale: hours > STALE_HOURS, hours: Math.round(hours * 10) / 10 };
}

/** Totals over complete (non-partial) days in [from, to]; uniques are NOT summed (see header). */
export function totals(history, from, to) {
  const rows = (history?.days ?? []).filter((d) => !d.partial && d.date >= from && d.date <= to);
  if (!rows.length) return { days: 0, views: null, clones: null };
  return { days: rows.length, views: rows.reduce((a, d) => a + d.views, 0), clones: rows.reduce((a, d) => a + d.clones, 0) };
}
