# Evidence — first-app SLO, windows-dev, 2026-12-05

Measured with [`tools/do-slo-dx.mjs`](https://github.com/hoanganh8389/open-silk/blob/main/tools/do-slo-dx.mjs) of open-silk ([method](https://github.com/hoanganh8389/open-silk/blob/main/docs/guides/MEASURE-SLO.md)). No AI agent is involved: this is the tool path "clean clone → install → build → app from the `minimal-app` template outside the repo → `run.mjs dev --create-db` until `/health/ready` is 200 → one write and read-back through the API".

| Field | Value |
| --- | --- |
| open-silk commit | `6fbe219b19b3c6cb7ea96cf996282c84fb5f399b` |
| Node | v24.15.0 |
| Profile | `windows-dev` (Windows 11 Pro, 16 logical CPUs) |
| Database | throw-away PostgreSQL in Docker, one `slo_<id>_dev` database per run, dropped afterwards |
| Series | 2026-12-05 17:20–17:45 (+07:00): 10 warm, then 10 cold |
| Machine load | **shared and busy**: total CPU averaged 76 % during the warm runs and 75 % during the cold runs (`typeperf`, one sample every 10 s; other sessions, WSL and antivirus running). Numbers on an idle machine are expected to be lower. |

## Summary

| Cache | Valid / runs | Success | Median total | p95 | install | build | create | start |
| --- | --- | --- | ---: | --- | ---: | ---: | ---: | ---: |
| warm (machine pnpm store) | 10 / 10 | 10 / 10 | 62.8 s | not published (< 20 runs) | 7.9 s | 44.6 s | 2.5 s | 5.8 s |
| cold (new pnpm store) | 10 / 10 | 10 / 10 | 74.3 s | not published (< 20 runs) | 12.6 s | 44.8 s | 3.5 s | 7.2 s |

Medians are nearest-rank (a measured value). No run was invalid (no Windows native crash, L-160).

## Limits

- "Cold" means a new pnpm store only; network and OS file caches still help. It is not a fresh machine.
- The build is about 70 % of the time; it is the first thing to optimise.
- One machine profile. The Linux reference profile (`linux-ref`, Docker `node:24.15.0-bookworm`) has not been measured yet.
- The tool path is not the agent path: time for an AI agent to do the same job belongs to SilkBench (not run).

## Runs — warm

| # | outcome | total s | clone | install | build | create | start | smoke |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| 1 | ok | 62.7 | 1.8 | 8.1 | 44.6 | 2.2 | 5.8 | 0.1 |
| 2 | ok | 63.4 | 1.8 | 7.9 | 45.8 | 2.3 | 5.6 | 0.1 |
| 3 | ok | 53.6 | 1.8 | 7.0 | 37.7 | 2.0 | 5.1 | 0.1 |
| 4 | ok | 53.8 | 2.0 | 8.2 | 36.3 | 2.6 | 4.6 | 0.1 |
| 5 | ok | 62.8 | 1.6 | 7.0 | 44.5 | 3.4 | 6.2 | 0.1 |
| 6 | ok | 67.7 | 1.9 | 8.0 | 50.5 | 2.1 | 5.1 | 0.1 |
| 7 | ok | 54.8 | 1.7 | 7.3 | 35.7 | 3.3 | 6.7 | 0.1 |
| 8 | ok | 70.1 | 2.0 | 6.8 | 50.8 | 3.1 | 7.2 | 0.1 |
| 9 | ok | 82.0 | 3.1 | 10.4 | 57.8 | 3.4 | 7.2 | 0.1 |
| 10 | ok | 68.3 | 1.6 | 10.5 | 47.4 | 2.5 | 6.2 | 0.1 |

## Runs — cold

| # | outcome | total s | clone | install | build | create | start | smoke |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| 1 | ok | 78.6 | 2.3 | 12.3 | 43.4 | 9.6 | 10.9 | 0.1 |
| 2 | ok | 74.9 | 2.1 | 13.7 | 48.1 | 3.7 | 7.2 | 0.1 |
| 3 | ok | 66.7 | 2.7 | 13.0 | 40.8 | 2.9 | 7.2 | 0.1 |
| 4 | ok | 63.6 | 2.2 | 12.3 | 40.2 | 3.2 | 5.6 | 0.1 |
| 5 | ok | 69.2 | 2.1 | 11.6 | 44.8 | 3.5 | 7.2 | 0.1 |
| 6 | ok | 74.5 | 2.0 | 12.2 | 48.3 | 3.7 | 8.2 | 0.1 |
| 7 | ok | 76.3 | 2.7 | 12.7 | 49.8 | 3.3 | 7.7 | 0.1 |
| 8 | ok | 74.3 | 2.1 | 12.6 | 44.8 | 5.4 | 9.3 | 0.1 |
| 9 | ok | 74.8 | 2.4 | 13.7 | 46.3 | 4.1 | 8.2 | 0.1 |
| 10 | ok | 69.6 | 2.5 | 13.4 | 43.4 | 3.0 | 7.2 | 0.1 |
