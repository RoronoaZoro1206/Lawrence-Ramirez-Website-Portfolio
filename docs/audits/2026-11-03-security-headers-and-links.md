# Security review - headers and link sanitization (2026-11-03)

Scope: proactive security audit of destination handling, external links, and build/hosting configuration for the Website Portfolio. Review only plus applied minimal header configuration; no deployment or live operations.

## Reviewed base

- Branch: `master` at current working tree (includes Vercel prep, Analytics, Speed Insights, PNG optimization).
- Files inspected: `src/lib/links.ts`, `vercel.json`, `index.html`, `package.json`, source tree for secret-like patterns.

## Traced implementation

| Area | Verified path and behavior |
|---|---|
| Web URL sanitization | `src/lib/links.ts` `safeWebUrl` rejects control/whitespace chars, requires `https:` protocol, rejects embedded credentials (`username`/`password`). |
| Email link sanitization | `emailHref` validates a strict email regex and rejects CR/LF injection; returns `mailto:` only. |
| Hosting headers | `vercel.json` provides X-Frame-Options DENY, X-Content-Type-Options nosniff, Referrer-Policy strict-origin-when-cross-origin, Permissions-Policy, immutable cache for `/assets/*`, SPA rewrite. |
| CSP | Added `Content-Security-Policy` allowing `'self'`, inline scripts/styles (theme init), and Vercel Insights domains (`va.vercel-scripts.com`, `vitals.vercel-insights.com`); `frame-ancestors 'none'`. |
| Secrets | Source scan for `api_key/secret/token/password` found no credentials. `.vercelignore` excludes docs/tests/scripts/History. |

## Bounded changes

- Added CSP header to `vercel.json` (hosting config only; no application code change).
- No changes to `src/lib/links.ts` (already compliant); unit tests for edge cases remain a backlog item.

## Verification

- `npm run format:check`: PASS.
- `npm run build`: PASS (Vite build, no warnings).
- Secret scan: no hits in `src/`, `public/`, root config files.

## Limits

- codex-security MCP was unavailable (`workbench_db.py` missing); this audit is a manual review, not a service scan.
- CSP not yet validated against a live Vercel deployment; Analytics/Speed Insights domains may need adjustment if blocked.
- No unit tests added for unicode/mixed-case scheme edge cases (backlog item remains).

## Next steps

- Deploy/redeploy to Vercel and confirm no CSP violations in browser console.
- Add unit tests for `safeWebUrl`/`emailHref` edge cases (backlog).
- Re-run codex-security once the MCP environment is repaired.
"