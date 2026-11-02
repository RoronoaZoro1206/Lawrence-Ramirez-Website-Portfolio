# Development workflow

`AGENTS.md` contains the repository rules. This document holds operational details so
routine tasks do not load a large checklist. `TASK_PROGRESS.txt` is the current checkpoint;
`docs/history/` preserves superseded checkpoints. Approved Superpowers specifications and
plans remain under `docs/superpowers/`.

## Verification

Use focused tests during implementation. Run the applicable broader suites before completion;
documentation-only changes need link/config/diff checks, not another full application test run.
Record the command, result and scope in the current checkpoint (`TASK_PROGRESS.txt`).

From the repository root:

```powershell
npm test
npm run typecheck
npm run build
npm run format:check
```

- `npm test` runs Node's native test runner on `tests/*.test.ts` (link/email sanitization).
- `npm run typecheck` runs `tsc -b --pretty false`.
- `npm run build` runs `tsc -b && vite build` and outputs `dist/`.
- `npm run format:check` runs Prettier on `src scripts tests *.json *.ts index.html`.

After meaningful code changes, refresh the Graphify graph:

```powershell
graphify update .
```

Review the scoped diff before completion:

```powershell
git diff --check
git status --short
git diff
```

## Knowledge management

- **Graphify:** `graphify-out/` knowledge graph; query before broad exploration for nontrivial changes.
- **Obsidian:** `docs/knowledge/` vault (Home, Architecture, Design System, Components and Layout, Development Decisions, Testing and Accessibility). Update affected notes after verified changes.
- **ICM:** `.icm/memories.db` persistent memory; recall before substantial tasks, store after verified milestones.

## Audits and history

- Security/quality audits go in `docs/audits/YYYY-MM-DD-<topic>.md`.
- Superseded TASK_PROGRESS snapshots go in `docs/history/YYYY-MM-DD-<topic>.txt` (and top-level `History/`).
- Keep `TASK_PROGRESS.txt` limited to current milestones, pending work, verified results, constraints and an exact resume point. Archive before replacing.

## Deployment

- Vercel: `vercel.json` + `.vercelignore` present. Build `npm run build`, output `dist`, install `npm ci`, Node 22.x.
- No secrets/env vars required (static SPA). `noindex` meta retained until final content confirmed.
"