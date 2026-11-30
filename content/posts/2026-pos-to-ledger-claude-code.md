---
title: "Stop letting Claude Code invent your ledger: a POS that posts to real books"
published: false
description: "Coding agents build a nice till screen, then make up the accounting. Here is how to give Claude Code a real ledger to post to, and where the token savings come from."
tags: ai, opensource, claude, webdev
---

<!-- Draft. Primary keyword: "Build a POS system with Claude Code". Secondary: "Reduce Claude Code token usage". Vietnamese edition: 2026-pos-to-ledger-claude-code.vi.md. Set published: true only after you have run the commands below yourself. -->

Ask a coding agent for a POS and you get a gorgeous till screen in ten minutes.

Now ask: "where does this sale go in the books?"

You get a `journal_entries` table the model made up on the spot. No source document. No way to fix a mistake except editing history. And when the network retries, the same sale is posted twice.

That's the part that worries me. Accounting is the one place where generated code fails *quietly*, and you only find out at month-end. It's also where the agent burns the most tokens: designing, rewriting and debugging a ledger it has no business inventing in the first place.

## Don't generate the ledger. Plug into one.

The fix isn't a better prompt. It's giving the agent something real to post to, so it only writes the part that's actually yours: the POS.

The kernel I'm pointing at is [open-ketoan](https://github.com/hoanganh8389/open-ketoan). The [OpenSilk Accounting Kit](https://github.com/hoanganh8389/opensilk-accounting-kit) pins it at a verified commit and tells the agent what already exists, so it plans reuse instead of regenerating.

The kernel enforces four rules for every app that posts to it:

1. **No valid business document, no journal entry.**
2. **Append-only ledger.** You fix mistakes with a reversing document, never by editing history.
3. **One posting gate** for UI, POS, API and AI alike.
4. **The accountant owns the account mapping.** Your POS sends document types and catalog codes. It never picks debit and credit accounts.

Rule 4 is my favorite. It removes the single most dangerous thing an agent can improvise.

## Try it in two minutes

```bash
git clone https://github.com/hoanganh8389/opensilk-accounting-kit.git
node opensilk-accounting-kit/tools/opensilk.mjs plan --project ./my-shop --need pos-to-ledger,purchasing-inventory
```

`plan` is read-only. On an empty project it pins the source (`open-ketoan` `v0.1.0`, GPL-2.0-or-later) and prints what you can reuse, each item with an honest status:

| Reuse | Status |
| --- | --- |
| POS posting in four steps, with a runnable sample | available |
| Single posting gate: submit documents, preflight, dry-run postings | available |
| Every rejection comes with a code, a fix and a legal basis | available |
| Item cost: monthly average (FIFO is on the roadmap) | partial |

Then open `my-shop` in Claude Code and say:

```text
Use the opensilk-accounting skill to post every POS sale and refund to the ledger exactly once.
Plan first, ask before installing or changing anything, and only report done when the kernel's checks pass.
```

Don't want to clone anything else? Install the entry-point skill:

```bash
npx skills add hoanganh8389/opensilk-skills --skill opensilk-start
```

The agent asks for your approval, vendors the pinned source read-only, reads only the files the plan lists, writes your POS module, and finishes with `verify` plus your own tests.

## Where the tokens go (and what I can't prove yet)

Three things stop the burn: the agent doesn't generate a ledger, doesn't invent endpoints, and doesn't read whole repositories. It reads the files the plan names. Those are the mechanisms behind OpenSilk's goal of up to 90% fewer tokens.

I want to be straight about this: **90% is a target, not a measured result.** Token-saving claims are cheap, so I'm publishing the method first. [opensilk-benchmarks](https://github.com/hoanganh8389/opensilk-benchmarks) builds the same app from scratch and on the kit, same model, same acceptance tests. Numbers go up only after five passing runs per arm. If the result is lower than 90%, that's what gets published.

## What it doesn't do (yet)

- The shipped rule packs are **Vietnamese** (TT99). Charts of accounts and tax rules for other countries don't exist yet, and the agent says so instead of making them up. Rule-pack contributions are very welcome.
- open-ketoan is an early pre-release (`v0.1.0`). Item costing is monthly average; FIFO is planned.
- Manufacturing costing isn't available.

Everything is open source and your data stays in your own database.

## Over to you

If you try it, tell me what broke. Issues on the [kit](https://github.com/hoanganh8389/opensilk-accounting-kit/issues) are the fastest way, and I'd especially like to hear from anyone with accounting rules for another country.
