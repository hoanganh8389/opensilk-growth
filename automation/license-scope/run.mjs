#!/usr/bin/env node
// [2026-12-09 11:20 PM Johnny Chu - Chu Hoàng Anh] RETAIL-LEADERSHIP-C — "0 VND" means license fees only (docs/RETAIL-LEADERSHIP.md §7).
// Reads the license GitHub detects for every registered repository and says whether its software license fee is zero.
// Repository level only: dependencies and editions are not checked yet, so retailLeadership.differentiators.openSourceLicenseFee
// stays license_scope_required until they are.
//   node automation/license-scope/run.mjs            print
//   node automation/license-scope/run.mjs --write    write reports/license-scope.md
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { parseArgs, loadRegistry, ROOT } from '../lib/core.mjs';

// OSI-approved licenses seen in the ecosystem: no license fee. Anything else needs a person to read it.
export const OPEN = /^(MIT|Apache-2\.0|BSD-[23]-Clause|MPL-2\.0|ISC|(A|L)?GPL-[23]\.0(-only|-or-later)?|GPL-2\.0\+?|LGPL-2\.1(-only|-or-later)?)$/;
export function classify(spdx) {
  if (!spdx || spdx === 'NOASSERTION') return { fee0: null, note: 'license not detected: read LICENSE by hand' };
  return OPEN.test(spdx) ? { fee0: true, note: /GPL/.test(spdx) ? 'no fee; copyleft obligations when distributing' : 'no fee' } : { fee0: null, note: 'not on the open list: read by hand' };
}

if (process.argv[1]?.replace(/\\/g, '/').endsWith('license-scope/run.mjs')) {
  const args = parseArgs(process.argv.slice(2));
  const reg = loadRegistry();
  const rows = reg.repositories.map((r) => {
    let spdx = null, visibility = '?';
    try {
      const j = JSON.parse(execFileSync('gh', ['api', `repos/${reg.owner}/${r.name}`], { encoding: 'utf8' }));
      spdx = j.license?.spdx_id ?? null; visibility = j.private ? 'private' : 'public';
    } catch { visibility = 'not found'; }
    // registry › license records a LICENSE read by hand when GitHub cannot detect it.
    if ((!spdx || spdx === 'NOASSERTION') && r.license?.spdx) return { name: r.name, visibility, spdx: r.license.spdx, ...classify(r.license.spdx), note: `${classify(r.license.spdx).note} (${r.license.source})` };
    return { name: r.name, visibility, spdx, ...classify(spdx) };
  });
  const at = new Date().toISOString().slice(0, 10);
  const lines = [`# License scope — ${at}`, '', 'Repository licenses as GitHub detects them. "0 VND" applies to the software license fee of repositories marked yes; hosting, integration, services and operations cost extra. Dependencies and editions are **not checked yet**.', '',
    '| Repository | Visibility | License | License fee 0 | Note |', '| --- | --- | --- | --- | --- |',
    ...rows.map((r) => `| ${r.name} | ${r.visibility} | ${r.spdx ?? '—'} | ${r.fee0 === true ? 'yes' : 'review'} | ${r.note} |`)];
  console.log(lines.join('\n'));
  if (args.write) { writeFileSync(join(ROOT, 'reports', 'license-scope.md'), lines.join('\n') + '\n'); console.log('wrote reports/license-scope.md'); }
}
