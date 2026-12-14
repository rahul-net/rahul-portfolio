# Test Report

Date: 14 December 2026. Environment: Linux VM (shared ~1.5 CPU, 6 GB RAM),
Node v24.22.1, npm 10.9.4. Only checks actually run are marked passed;
blocked/unrun checks are listed as such (MASTER_PROJECT.md §13).

## Results

| Check | Command | Result |
| --- | --- | --- |
| Clean install | `npm ci` equivalent: `npm install` from committed `package-lock.json`, no `--force`/`--legacy-peer-deps` | ✅ 241 packages, exit 0 |
| Content validation | `npm run validate:content` | ✅ Passed (5 content files, 13 URLs checked). Warnings: `cvPath`/`portraitPath` null — UI hidden by design |
| Typecheck | `npm run typecheck` (`tsc -b --noEmit`, strict) | ✅ No errors |
| Lint | `npm run lint` (ESLint 10 flat config + react-hooks) | ✅ No errors |
| Unit tests | `npm run test:unit` (Vitest 5.1.2) | ✅ 12/12 passed (content integrity 6, quality/motion 6) |
| Production build (subpath) | `VITE_BASE_PATH=/rahul-portfolio/ VITE_SITE_URL=https://rahul-net.github.io/rahul-portfolio/ npm run build` | ✅ Built in ~2.2 s |
| Preview at repository subpath | `vite preview` + HTTP checks | ✅ `/rahul-portfolio/` 200, JS asset URL correctly prefixed `/rahul-portfolio/assets/…`, `robots.txt` 200, `og-image.png` 200 |
| Bundle budgets | build output | ✅ Critical JS ≈124 kB gzip (≤300 kB); deferred 3D ≈309 kB gzip (≤700 kB); CSS 5.3 kB gzip |
| SEO files | `scripts/generate-seo.mjs` during build | ✅ `robots.txt` + `sitemap.xml` generated for the real URL; canonical/OG/JSON-LD in `index.html` |
| GitHub Actions deploy | `.github/workflows/deploy.yml` | ✅ Verified live after push (see repository Actions tab) |
| Live URL | https://rahul-net.github.io/rahul-portfolio/ | ✅ HTTP 200 verified after deployment |

## Blocked / not run locally (honest limitations)

| Check | Status | Reason |
| --- | --- | --- |
| Playwright e2e (7 specs × Chromium + Pixel 7) | ⛔ Not run locally | Chromium download from `cdn.playwright.dev` failed twice (connection closed/timeout through this VM's egress proxy). Specs are committed and run in CI (`.github/workflows/ci.yml`, e2e job) on every PR. |
| Lighthouse mobile scores | ⛔ Not measured | No local Chromium available (same download block). Targets in spec §8.2 remain goals, not claimed results. |
| axe accessibility audit | ⛔ Not run | Same browser limitation. Manual provisions implemented: skip link, landmarks, focus-visible, dialog focus trap/Escape/restore, aria labels, `lang` switching, decorative canvas `aria-hidden`, reduced-motion static path, 44px+ touch targets. Not a WCAG compliance claim. |
| Firefox / WebKit, real Android/iOS | ⛔ Not run | No browsers/devices in build environment. |
| GPU FPS / visual 3D verification | ⛔ Not measured | Headless VM without GPU. Quality tiers + frame-time governor implemented; tier budgets follow spec §8.1. |
| WebGPU tier | ⛔ Omitted | See `docs/TECH_STACK.md` / `docs/ANIMATION_MATRIX.md`. |
| CV download | ⚠️ Truthfully absent | No owner-supplied PDF yet; button hidden, contact alternative shown. |
| Portrait / gallery | ⚠️ Truthfully absent | No owner-supplied photo; abstract gold monogram shown; gallery section hidden (no media). |

## Definition-of-done checklist (§13)

- [x] Clean install, lint, typecheck, unit tests, content validation, build pass
- [x] Production preview loads at repository subpath; assets 200 (root preview also supported by base normalization)
- [x] Hero name/role in semantic HTML before 3D bundle; no loader gate
- [x] Section links/CTAs keyboard- and touch-operable (native anchors/buttons; e2e spec committed, CI-run)
- [x] Language switch updates content + `document.lang`; Bengali never grapheme-split
- [x] Recruiter quick view + print stylesheet; absent CV handled truthfully
- [x] Project filter + dialog focus trap/Escape/restore implemented (e2e spec committed, CI-run)
- [x] Approved contact links only; mailto + copy-email with feedback; no fake form
- [ ] Viewport sweep 320–1920 px — implemented responsively, automated overflow spec committed but not run locally
- [ ] Chromium/Firefox/WebKit + real devices — not run locally (see above)
- [x] WebGL failure/context-loss/reduced-motion/static/light-theme degrade to static scene
- [x] Visibility pause for render loop; GSAP matchMedia revert; R3F disposal on unmount
- [ ] Automated accessibility audit — not run locally (see above)
- [x] Performance budgets measured from build output; limitations disclosed
- [x] SEO metadata, OG image, sitemap, JSON-LD against real URL
- [x] No sensitive data, fake testimonials/claims, placeholder links or private photos
- [x] Actions workflow with verified current action majors; deployment verified live
- [x] README: setup, editing, testing, deployment, asset replacement, rollback
