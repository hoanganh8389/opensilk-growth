# Build a POS system with Claude Code that posts to a real ledger

*Draft for dev.to / Hashnode. Primary keyword: "Build a POS system with Claude Code". Secondary: "Reduce Claude Code token usage". Vietnamese edition: [2026-pos-to-ledger-claude-code.vi.md](2026-pos-to-ledger-claude-code.vi.md).*

Ask a coding agent for a POS and you get a nice till screen. Ask where the sale goes in the books and you get a made-up `journal_entries` table: no source document, no way to fix a mistake without editing history, the same sale posted twice after a retry.

That is where AI spends tokens and where it fails quietly. Accounting rules are not something an agent should reinvent in every project.

## The idea

Give the agent an accounting kernel that already enforces the rules, and let it write only the POS. The kernel is [open-ketoan](https://github.com/hoanganh8389/open-ketoan). The [OpenSilk Accounting Kit](https://github.com/hoanganh8389/opensilk-accounting-kit) pins it at a verified commit and tells the agent what exists, so it plans reuse instead of generating a ledger.

Four rules the kernel enforces for every app that posts to it:

1. No valid business document, no journal entry.
2. The ledger is append-only; mistakes are fixed by reversing documents.
3. One posting gate for UI, POS, API and AI.
4. The accountant owns account mapping. Your POS sends document types and catalog codes, never debit and credit accounts.

## Try it

```bash
git clone https://github.com/hoanganh8389/opensilk-accounting-kit.git
node opensilk-accounting-kit/tools/opensilk.mjs plan --project ./my-shop --need pos-to-ledger,purchasing-inventory
```

`plan` is read-only and prints JSON. On an empty project it pins the source (`open-ketoan` `v0.1.0`, GPL-2.0-or-later) and lists what to reuse, with an honest status for each item. Among them:

| Reuse | Status |
| --- | --- |
| POS posting in four steps, with a runnable sample | available |
| Single posting gate: submit documents, preflight, dry-run postings | available |
| Every rejection has a code, a fix and a legal basis | available |
| Item cost: monthly average (FIFO on the roadmap) | partial |

Then open `my-shop` in Claude Code and say:

```text
Use the opensilk-accounting skill to post every POS sale and refund to the ledger exactly once.
Plan first, ask before installing or changing anything, and only report done when the kernel's checks pass.
```

Install the skill without cloning anything else:

```bash
npx skills add hoanganh8389/opensilk-skills --skill opensilk-start
```

The agent asks for approval, vendors the pinned source read-only, reads only the files the plan lists, writes your POS module, and finishes with `verify` plus your tests.

## Where tokens are saved (and what is not proven)

The agent does not generate a ledger, does not invent endpoints, and does not read whole repositories: it reads the files the plan names. Those are the mechanisms behind OpenSilk's target of up to 90% fewer tokens. **It is a target, not a measured result.** The method is public in [opensilk-benchmarks](https://github.com/hoanganh8389/opensilk-benchmarks) and results will be published there only after at least five passing runs per arm.

## Limits you should know

- The shipped rule packs are **Vietnamese** (TT99). Other countries' charts of accounts and tax rules do not exist yet; the agent says so instead of making them up.
- open-ketoan is an early pre-release (`v0.1.0`). Item costing is monthly average; FIFO is planned.
- Manufacturing costing is not available.

Everything is open source and the data stays in your own database. If you try it, tell us what broke: issues are welcome on the [kit](https://github.com/hoanganh8389/opensilk-accounting-kit/issues).
