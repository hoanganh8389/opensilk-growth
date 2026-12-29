// [2026-12-29 11:10 PM Johnny Chu - Chu Hoàng Anh] OB-L2-LF05 — "Run Open Backend" in three commands: generated from messaging.agentLess.quickstart.run,
//   the same block in en / vi / zh-CN, under its own heading after "Reuse with AI". open-backend's test lf05-run checks the README equals its RUN_COMMANDS.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadMessaging, renderBlock, runCommands } from '../automation/lib/core.mjs';

const bashBlocks = (text) => [...text.matchAll(/```bash\n([\s\S]*?)```/g)].map((m) => m[1].trim().split('\n'));

test('run commands: three lines, a release CLI tarball of cliVersion, setup then start', () => {
  const run = loadMessaging().agentLess.quickstart.run;
  assert.match(run.cliVersion, /^\d+\.\d+\.\d+$/, 'a released version, no -rc');
  const c = runCommands(run);
  assert.equal(c.length, 3);
  assert.equal(c[0], `npx --yes --package https://github.com/hoanganh8389/open-backend/releases/download/v${run.cliVersion}/bizcity-cli-${run.cliVersion}.tgz bizcity init ${run.app} && cd ${run.app}`);
  assert.deepEqual(c.slice(1), ['npm install && npm run setup', 'npm start']);
});

test('pitch block: the same run block in en / vi / zh-CN, after the reuse route and before "start with what you have"', () => {
  const m = loadMessaging(); const run = m.agentLess.quickstart.run;
  for (const lang of ['en', 'vi', 'zh-CN']) {
    const b = renderBlock('pitch', lang, 'open-backend');
    const runs = bashBlocks(b).filter((x) => x[0].includes('bizcity init'));
    assert.equal(runs.length, 1, `${lang}: one run block`);
    assert.deepEqual(runs[0], runCommands(run), `${lang}: commands`);
    const iReuse = b.indexOf(`### ${run[lang].reuseTitle}`), iRun = b.indexOf(`### ${run[lang].title}`), iFrom = b.indexOf(`### ${m.pitch[lang].startFrom}`);
    assert.ok(iReuse > 0 && iRun > iReuse && iFrom > iRun, `${lang}: heading order`);
    assert.ok(b.includes(run.guide), `${lang}: link to the step-by-step guide`);
    for (const need of ['22.12', '15', 'DATABASE_URL', 'READY', '.owner-signin.txt']) assert.ok(run[lang].intro.includes(need) || run[lang].after.includes(need), `${lang}: says ${need}`);
  }
});
