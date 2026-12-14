# Rahul Devdas — Professional Portfolio

Immersive professional portfolio for **Rahul Devdas**, hospitality professional
(luxury housekeeping, Seychelles) with independent web/app projects and Bengali
digital content. Cinematic dark-luxury design with a procedural Three.js
signature sculpture, English/Bengali language switch, recruiter quick view and
print stylesheet. Live: https://rahul-net.github.io/rahul-portfolio/

Built to the specification in [`MASTER_PROJECT.md`](MASTER_PROJECT.md).

## Stack

React 19.3 · TypeScript 6.0 · Vite 8.4 · Three.js r187 · React Three Fiber 9.8 ·
Drei 10.7 · GSAP 3.15 · Node 24 (see `.nvmrc`). Full versions and rationale:
[`docs/TECH_STACK.md`](docs/TECH_STACK.md). Effect-by-effect status:
[`docs/ANIMATION_MATRIX.md`](docs/ANIMATION_MATRIX.md). Test evidence:
[`docs/TEST_REPORT.md`](docs/TEST_REPORT.md).

## Run locally

```bash
nvm use          # Node 24
npm ci
npm run dev      # http://localhost:5173
```

## Verify

```bash
npm run lint
npm run typecheck
npm run test:unit
npm run validate:content
npm run build
npm run preview
npm run test:e2e   # needs: npx playwright install --only-shell chromium
```

To preview exactly as deployed under the project subpath:

```bash
VITE_BASE_PATH=/rahul-portfolio/ VITE_SITE_URL=https://rahul-net.github.io/rahul-portfolio/ npm run build
npm run preview    # http://localhost:4173/rahul-portfolio/
```

## Edit content

All content is typed data in `src/content/` + `src/i18n/` — no component edits
needed. See [`docs/CONTENT_GUIDE.md`](docs/CONTENT_GUIDE.md), including how to
publish the CV PDF and portrait when supplied (both are intentionally absent
until then; the UI hides the download button and shows a gold monogram).

## Deploy

Push to `main`. GitHub Actions (`.github/workflows/deploy.yml`) lints,
typechecks, unit-tests, validates content, builds with the Pages base path from
`actions/configure-pages`, and deploys to GitHub Pages. Repository Settings →
Pages → Source must be **GitHub Actions**. No tokens or secrets are required.
Pull requests run `.github/workflows/ci.yml` (verify + Playwright e2e).

## Rollback

- **Content/code**: revert the offending commit on `main` (`git revert <sha>`)
  and push — the workflow redeploys the previous state.
- **Deployment only**: in the repository's Actions tab, re-run the last known
  good "Deploy portfolio to GitHub Pages" workflow run; or in Settings → Pages,
  temporarily disable Pages to take the site offline without deleting anything.
- Never force-push `main`; history is the rollback record.

## Privacy

No tracking, no analytics, no secrets in client code. Only owner-approved
public contact channels are published. See `MASTER_PROJECT.md` §4.3.
