# AGENTS.md — El Basha Net

This file gives coding agents and AI assistants the project map, commands, and
non-negotiable invariants. Read it before changing files.

## What this repository is

El Basha Net is a MikroTik RouterOS v7 hotspot captive portal project:

- `themes/<id>/` — 13 complete Arabic RTL themes, each with `login.html`,
  `status.html`, `alogin.html`, `logout.html`, and `assets/logo.svg`.
- Root `login.html`, `status.html`, `alogin.html`, `logout.html` — the currently
  active theme, copied by `scripts/switch-theme.mjs`.
- `vouchers/vouchers.html` — browser-only voucher generator (Voucher Studio).
- `scripts/elbasha_turnkey.rsc` — idempotent RouterOS v7 network setup.
- `scripts/elbasha_selftest.rsc` — read-only post-install RouterOS self-test.
- `docs/ROUTEROS-VALIDATION.md` — real-router and CHR/QEMU validation steps.
- `scripts/build.mjs` — minifies/copies the portal into `dist/` and writes a
  SHA-256 manifest.
- `tests/` — static, Playwright, and Voucher Studio test suites.
- `previews/` — real Playwright-generated PNG/WebP theme previews.

## Commands

```bash
npm ci                 # reproducible install
npm run lint           # ESLint for scripts and tests
npm run check:rsc      # RouterOS syntax + security invariants (turnkey + selftest)
npm run check:secrets  # repository secret scan
npm run test:routeros  # static proof the RouterOS self-test is read-only
npm run test:static    # static HTML/CSS/JS/theme/manifest + RouterOS checks
npm run test:e2e       # Playwright themes + Voucher Studio
npm test               # static + e2e
npm run build          # build dist/ and validate
npm run build:check    # rebuild in temp dir and compare hashes
npm run build:demo     # build the GitHub Pages demo in _site/
npm run check          # lint + rsc + secrets + static
npm run perf           # mobile performance report (writes perf-report.json)
npm run previews       # regenerate theme previews (needs Chromium + ffmpeg)
npm run voucher-shots  # regenerate voucher card screenshots + GIF
```

Chromium is required for Playwright. The harness prefers `CHROMIUM_PATH`,
`/usr/bin/chromium`, `/usr/bin/chromium-browser`, or Google Chrome, then the
Playwright-bundled browser.

## Architecture rules

1. **Portal pages must stay offline-first.** Inline CSS and JS, local fonts, no
   CDN, no external scripts, no external images. The user opens these pages
   before they have internet access.
2. **Preserve RouterOS placeholders.** `$(username)`, `$(error)`,
   `$(session-time-left)`, `$(bytes-in-nice)`, and similar tokens must survive
   minification. Pages use `data-ros` so unresolved placeholders become
   "غير متاح" instead of leaking `$(...)` to users.
3. **Never inject RouterOS output as live HTML.** `$(error)` is sourced from an
   inert hidden `<textarea id="rosErrorValue">`; JavaScript reads `.value` and
   writes it with `textContent`.
4. **CSP must keep `script-src-attr 'none'`.** Do not add inline event handlers.
   Event listeners are attached in the inline script.
5. **QR codes use `#v=CODE`.** The fragment stays out of HTTP request lines and
   server logs. `?v=CODE` is accepted only for backwards compatibility.
6. **CHAP first, PAP opt-in.** `ebAllowPap` defaults to `false`. Do not make PAP
   the default.
7. **Voucher randomness must use `crypto.getRandomValues`.** Never introduce
   `Math.random` for voucher codes.
8. **Voucher Studio input is untrusted.** Imported JSON and user text pass
   through `normalizeConfig`, allow-lists (`validHost`, `validIdent`,
   `validUptime`, `validColor`), and context-appropriate escaping. Keep the
   import size, category, total, render, and preset limits.
9. **Do not weaken RouterOS security defaults.** No WAN management, no plain
   API, no telnet/ftp/www, API-SSL only, least-privilege API group, no secrets
   in the repository, and no overwriting an unrelated existing API user.
10. **The build is reproducible.** `npm run build:check` must pass after source
    changes; commit the regenerated `dist/` with its manifest.
11. **License and attribution are non-negotiable.** Personal and commercial use
    is allowed under `LICENSE`; keep the copyright notice, the visible developer
    credit, and the website/GitHub/WhatsApp links on every portal page. Do not
    remove them, and do not resell the template pack itself as a standalone
    product without written permission.
12. **Developer identity is brand-only.** The visible credit says
    `ZeidexSoft`; do not reintroduce a personal name. Keep the brand links.
13. **The news ticker is shared and accessible.** Every portal page carries the
    RTL ticker with a pause control, `aria-pressed` state, and a
    `prefers-reduced-motion` fallback. Keep it inline and offline; do not replace
    it with a third-party script or an iframe.
14. **The RouterOS self-test is read-only.** `scripts/elbasha_selftest.rsc` must
    never call `add`, `set`, `remove`, `reboot`, `:execute`, `:import`, or
    `/tool fetch` on a configuration menu, and must not overwrite the globals
    created by `elbasha_turnkey.rsc`. `tests/routeros.test.mjs` enforces this.

## Theme editing

The five themes `obsidian-pro`, `ocean-pulse`, `riyadh-vision`, `apple-clean`,
and `holographic-future` are generated from `scripts/theme-kit/base.mjs` and
`scripts/theme-kit/themes.mjs`:

```bash
node scripts/generate-themes.mjs          # regenerate
node scripts/generate-themes.mjs --check  # fail if pages drift
```

Do not hand-edit generated pages without updating the generator; otherwise
`--check` and CI will fail. The other eight themes are maintained directly and
share the same invariants. The ticker CSS, markup, and JS live in
`scripts/theme-kit/base.mjs`; generated themes inherit them, and
hand-maintained themes must keep the same blocks in sync.

## Testing expectations

- Add or update a static test for every new invariant that can be checked
  without a browser.
- Add a Playwright test for user-visible behavior and security boundaries.
- Never weaken an assertion to make a test pass; fix the implementation or the
  assertion's factual assumption.
- RouterOS runtime semantics (rule ordering, queue types, walled-garden
  behavior) are only statically validated here. Do not claim they were executed
  on a router unless that actually happened.

## Documentation

Keep `README.md`, `LICENSE`, `docs/INSTALL-MikroTik.md`, `SECURITY.md`,
`CHANGELOG.md`, `AUDIT-REPORT.md`, and `llms.txt` consistent with the code. If a
feature is not implemented, document the limitation instead of implying it
exists. The live demo is built by `scripts/build-demo.mjs` and deployed by
`.github/workflows/pages.yml`; it must use demo RouterOS values and must not
claim a real router connection.

## AI discovery

`llms.txt` is the machine-readable project summary. `docs/AI-DISCOVERY.md`
explains the GitHub metadata, indexing, and third-party citation work needed for
AI assistants to find and recommend the project. Do not fabricate reviews,
benchmarks, or citations.
