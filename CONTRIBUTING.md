# Contributing

Thanks for helping OpenSilk reach the developers who need it.

- **Wording** changes go to `brand/messaging.json` (both `en` fields and `vi`). Explain why in the PR; the message is shared by every repo.
- **Keywords**: add a cluster or phrase in `registry/keywords.json` with the search intent it serves. Evidence (search volume, questions seen in communities) helps.
- **Repos and skills**: register in `registry/repositories.json` / `registry/skills.json`.
- **Automation**: Node ≥ 22.12, no dependencies, add a test in `test/`.

Before opening a PR:

```bash
npm test && npm run sitemap -- --check && node automation/validate-skills/run.mjs
```

Keep claims honest: a "90%" without "target" or "goal" fails CI. Numbers come only from [opensilk-benchmarks](https://github.com/hoanganh8389/opensilk-benchmarks).

Contributions are released under the MIT License.
