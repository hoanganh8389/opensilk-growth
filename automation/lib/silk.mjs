// [2026-12-14 12:05 AM Johnny Chu - Chu Hoàng Anh] AGENT-LESS — pure counting of Silk Threads (front matter of *.silk.md + public library cards).
// One Silk = one distinct id. "verification: reported" is what the source repo declares; "independent" is counted only when a file says so.
const field = (text, key) => (new RegExp(`^${key}:\\s*(.+)$`, 'm').exec(text)?.[1] ?? '').trim();

export function countSilks(files, library) {
  const byId = new Map();
  for (const { repo, text } of files) {
    const id = field(text, 'id');
    if (id) byId.set(`${repo}:${id}`, { id, text });
  }
  const all = [...byId.values()];
  const has = (key, value) => all.filter((s) => field(s.text, key) === value).length;
  return {
    total: all.length,
    inLibrary: new Set(library.map((i) => i.url)).size,
    domains: [...new Set(all.map((s) => s.id.split('.')[0]))].sort(),
    reportedBySource: has('verification', 'reported'),
    independentlyVerified: has('verification', 'independent'),
    declaredReuse: all.filter((s) => field(s.text, 'derived_from').replace(/[[\]\s]/g, '')).length,
    tokenSavings: null,
  };
}
