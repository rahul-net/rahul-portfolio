# RAHUL DEVDAS — IMMERSIVE PROFESSIONAL PORTFOLIO

**Master AI Development Prompt & Project Specification**  
**Project:** Rahul Devdas | Professional Portfolio  
**Design direction:** Cinematic luxury × interactive 3D × professional credibility  
**Deployment:** GitHub Pages + GitHub Actions  
**Revision:** 1.0 — 14 December 2026

---

## 1. MASTER INSTRUCTION TO THE AI DEVELOPER

Act as a principal frontend engineer, creative director, Three.js/WebGPU specialist, motion designer, accessibility engineer, technical SEO specialist, QA engineer and DevOps engineer.

Build a complete, production-ready professional portfolio website for Rahul Devdas. This is an implementation assignment, not a request for a tutorial, a design mockup, a static screenshot or a list of code snippets. Create the actual working repository, all source files, assets or graceful asset substitutes, configuration, automated tests, documentation and GitHub Pages deployment workflow.

The website should feel like an original award-caliber digital experience: a cinematic 3D journey through the owner's identity, hospitality career, skills, independent technology projects and creative work. It must simultaneously be credible to hotel and cruise recruiters, easy to navigate, fast on mobile, and accessible without animation or 3D support.

Do not copy another portfolio or use a generic template. Do not fabricate professional claims, qualifications, employer endorsement, numerical achievements, project completion, links, client testimonials or test results. Do not expose personal identifiers, passwords or private files.

**Execution directive:** Begin implementing immediately. Work through the phases in this document, inspect existing repository files if present, use real tooling and run builds/tests. Do not stop after creating a plan. Where content is missing, use clearly marked editable data or hide the relevant public component; never block the whole implementation. Ask only for information required for an external action or for factual publication. Do not claim a deployment is live until it has been verified.

## 2. PRODUCT GOALS AND AUDIENCE

Primary audience: international hospitality recruiters, luxury hotel hiring managers, cruise line recruiters and professional contacts. Secondary audience: technology collaborators and creative-project viewers.

Within the first screen a visitor must know the owner's name, professional field, current career focus, and how to access the CV or contact section. The site must offer two equally functional paths:

- **Explore the experience:** scroll through the cinematic 3D storytelling journey.
- **Recruiter quick view:** bypass visual storytelling and read the experience, verified skills, CV and contact information in a concise, semantic HTML layout.

Do not force the visitor through a loading screen, horizontal maze, 3D game or long intro to reach important content. Motion supports information hierarchy; it must never obscure it.

## 3. TECHNOLOGY STACK AND VERSION POLICY

Use a static-first frontend that can be deployed to GitHub Pages without a server.

| Layer | Preferred technology |
| --- | --- |
| UI | React, TypeScript, Vite |
| 3D | Three.js, React Three Fiber, Drei |
| Motion | GSAP, ScrollTrigger, `@gsap/react` (if compatible), CSS transitions |
| Advanced shaders | GLSL with WebGL, optional TSL with a compatible WebGPU renderer |
| Post-processing | Compatible Three.js or R3F post-processing pipeline |
| Styling | CSS custom properties, CSS Modules or modern CSS; optional Tailwind if justified |
| Icons | Lucide or locally bundled SVG icons |
| State | React state/context; Zustand only if necessary |
| Internationalization | Typed local English/Bengali dictionaries |
| Quality | ESLint, TypeScript, Vitest, Playwright, axe accessibility checks |
| Deployment | GitHub Actions, GitHub Pages, npm lockfile |

At the time this brief was prepared, the official Three.js releases page identified r187 as the latest stable release. Do not hard-code that version if the implementation happens later. Before installation:

1. Query `npm view three version`, `npm view react version`, `npm view vite version`, `npm view @react-three/fiber version`, `npm view @react-three/fiber peerDependencies --json`, `npm view @react-three/drei peerDependencies --json` and the equivalent for post-processing packages.
2. Choose mutually compatible stable releases, not alpha, beta, RC or canary versions. Prefer the latest stable compatible stack over forcing incompatible newest packages. Record actual versions and Node requirements in `README.md` and `docs/TECH_STACK.md`.
3. Use the Node LTS release compatible with the selected Vite version. Pin a Node version for reproducibility in `.nvmrc` and CI. Commit `package-lock.json`. Use `npm ci` in CI. Do not suppress peer conflicts with `--force` or `--legacy-peer-deps`.
4. Read migration guides and current APIs before using advanced effects. Do not introduce deprecated APIs from outdated tutorials.

**Renderer architecture:** Ship a stable WebGL2 implementation first. Add a WebGPU/TSL enhanced tier only when feature detection, initialization, selected libraries and shader compatibility have been tested. Isolate WebGPU code in a lazily loaded renderer adapter. Do not combine WebGL-only ShaderMaterial/EffectComposer pipelines directly with WebGPU/TSL. On unavailable WebGPU, use WebGL2; on unavailable WebGL2 or renderer failure, display a polished static HTML/CSS experience. The core site must not depend on WebGPU or an experimental R3F release.

Use only legitimately licensed fonts, models, textures, icons and other assets. Prefer self-hosting optimized local assets and procedural geometry. Record licenses in `THIRD_PARTY_NOTICES.md`.

## 4. PROFESSIONAL CONTENT AND DATA ACCURACY

Use English as the default for international recruiters, with an optional Bengali language switch. Keep all visible UI labels, accessibility labels, metadata and content synchronized with the active locale. Preserve employer names and technical proper nouns.

### 4.1 Initial content seed — verify before public release

The following is owner-provided or previously discussed information, not independent verification. Treat every specific claim as editable. Store `verificationStatus` or equivalent in the content model, and hide unconfirmed fields when producing the public build.

| Field | Initial working value / instruction |
| --- | --- |
| Name | Rahul Devdas |
| Primary role | Housekeeping Room Attendant / Hospitality Professional |
| Current employer | Constance Lemuria Resort, Seychelles — confirm current status and exact title |
| Current role start | January 2023 — verify against current CV |
| Prior employer | The Peninsula Chittagong, Bangladesh — confirm exact role and dates |
| Prior experience | 2019–2023 — verify precise dates and any overlap with current role |
| Career direction | Luxury hospitality and cruise ship housekeeping opportunities |
| Secondary focus | Independent web/app projects and digital creative work; do not imply formal software-engineering employment |
| GitHub | `https://github.com/rahul-net` — confirm ownership and public visibility |
| CV | Owner-supplied public-safe PDF, not a fabricated resume |
| Contact | Owner-approved professional email, LinkedIn and optional other contact channels |
| Portrait | Owner-supplied photo; do not alter facial identity or invent a likeness |
| Education/certifications | Leave unpublished until confirmed |
| Awards and metrics | Leave unpublished until documentary confirmation |

Suggested headline: **Hospitality Professional. Driven by Detail. Inspired by Technology.**

Suggested subheading: **A hospitality professional with a focus on guest comfort, service excellence and attention to detail, alongside an interest in independent digital projects.**

Provide a clear, understated professional summary. Suggested skill candidates for owner review: guest-room servicing, luxury housekeeping standards, attention to detail, hygiene and sanitation, guest communication, teamwork, time management, room presentation and privacy awareness. Publish only skills the owner approves. Do not add arbitrary skill percentages, fake ratings, fake certificates or invented years of experience. Derive any experience duration from verified dates, without double-counting overlapping periods.

### 4.2 Candidate independent project inventory

Add these as editable project candidates. Verify the owner's role, implementation status, screenshots, technologies, repositories and demo URLs before publishing. These are not assertions that every project is complete or publicly accessible.

| Project | Proposed description |
| --- | --- |
| GB Helper PRO | Member, collection and reporting workflow for microfinance |
| Boalkhali Connect | Community-oriented service-provider directory |
| Hisheb / Budget Master | Personal budgeting and expense-management application |
| You-win | Countdown and progress-tracking application |
| Legends Bangla | Bengali storytelling and digital-content initiative |
| Books Web App | School-book discovery and reading interface |
| Web2APK Studio | Web-to-Android packaging workflow experiment |
| Duplicate Photos Detector | Offline Android photo-organization concept/project |

Feature three to six approved projects at launch. Keep the rest in a configurable archive. Classify each as `live`, `prototype`, `in-development`, `concept` or `archived` only with evidence. A repository or demo button must appear only when its real URL is provided. No placeholder buttons pretending to work.

### 4.3 Personal privacy and public GitHub safety

Do not publish exact home address, date of birth, personal documents, passport/identity numbers, employer-confidential material, private family photos, account credentials, access tokens or private repository content. An optional nationality/location field must be explicitly approved. Strip sensitive metadata from uploaded photos where appropriate. Redact the public CV if needed. Do not include a private full CV or sensitive configuration in git history, even if hidden in the UI.

## 5. CREATIVE DIRECTION — THE SIGNATURE EXPERIENCE

**Concept name:** The Art of Excellence — a cinematic professional journey.

The visual motif is a precision-crafted, slowly rotating abstract sculpture representing care, discipline and continuous growth. It evolves across the page from a polished gold-edged ring or monogram-like geometric form into connected nodes, a career path and finally a calm contact scene. Use original procedural geometry instead of downloading an enormous decorative 3D model.

### Design system

| Token | Proposed value |
| --- | --- |
| Background | `#080B12` deep obsidian |
| Raised surface | `#111827` midnight slate |
| Primary accent | `#D5B67A` champagne gold |
| Secondary accent | `#7CC8D9` restrained cool cyan |
| Primary text | `#F5F5F2` warm ivory |
| Secondary text | `#B9C3D0` muted silver |
| Display type | An elegant locally hosted serif, e.g. Cormorant Garamond |
| UI/body type | Inter or a similarly legible sans serif |
| Bengali type | Noto Sans Bengali / Noto Serif Bengali, optimized subsets |
| Spacing | Consistent 4/8 px scale and generous editorial whitespace |
| Corners | Restrained 12–24 px for interactive surfaces |

Use premium editorial typography, cinematic light falloff, subtle depth, restrained glow, controlled gradients, thin metallic borders and high-quality composition. Avoid a neon gaming interface, unreadable text, heavy glassmorphism everywhere, random animation presets or excessive particles. Gold is an accent, not a full-page background.

The default is a dark cinematic theme. Also provide a functional light or simplified recruiter mode with appropriate contrast; no expensive duplicate 3D scene required.

## 6. INFORMATION ARCHITECTURE AND SECTION BEHAVIOR

Use a single-page document with semantic anchor navigation: `#home`, `#about`, `#experience`, `#skills`, `#projects`, `#achievements`, `#gallery`, `#resume`, `#contact`. Hide empty optional sections and remove their links. Include a sticky responsive header, skip link, active section indicator, language switch, motion/quality controls and quick-view link.

### 6.1 Opening / hero

- Render the owner name and headline immediately in semantic HTML, without waiting for the 3D bundle.
- After page is usable, introduce a 1–1.8 second optional cinematic reveal: faint star dust, light sweep and assembly of the signature 3D sculpture. No mandatory full-screen preloader.
- Animate name and headline with subtle staggered line/character entrances; keep an unsplit accessible text equivalent. For Bengali, do not split grapheme clusters or break conjuncts.
- Use a high-quality procedural ring/abstract monogram with PBR-like metal, realistic environment lighting, controlled reflections and soft shadows. Camera motion reacts gently to pointer movement and scroll.
- Include a real owner portrait if supplied, integrated as a restrained visual panel; no fabricated photo. Otherwise use an abstract monogram.
- Main CTAs: View Experience, Download CV (only when actual file exists), Contact Me. Include a visible skip-to-content path.

### 6.2 About

- Editorial split layout with portrait/monogram and professional narrative.
- Layered parallax at low amplitude; image mask reveal and subtle background lights.
- Add concise verified facts and career focus; no personal details unnecessary for recruitment.

### 6.3 Career / experience

- The key recruiter section: chronological employment cards, role, employer, location, verified dates, responsibilities and verified achievements.
- Use a 3D spline or luminous path as a decorative timeline that progresses with scrolling. Real HTML timeline remains available even if the 3D layer fails.
- Desktop camera tracks the active milestone; mobile uses a normal vertical timeline with minimal motion. No forced scroll locking.
- Do not use employer logos without appropriate permission or create an impression of official endorsement.

### 6.4 Skills

- Categorize hospitality skills, interpersonal skills, digital interests and technical projects separately.
- Optional interactive constellation: a particle/node network gently connects related topics as visitors focus or hover.
- Provide equivalent HTML tags/lists and keyboard/touch interaction. No hover-only information or unverified proficiency scores.

### 6.5 Selected projects

- Premium project grid with tasteful 3D perspective, animated image reveal and magnetic micro-interactions on fine pointers.
- A separate optional feature presents three approved projects on a rotating 3D display or carousel, controllable by arrows, keyboard and touch. The regular grid remains the main accessible interface.
- Filter by Web, Android, Creative and other verified categories. Add project detail dialog or expandable case study: purpose, role, problem, approach, technology, status, screenshots and real links.
- Do not autoplay a heavy gallery or fake project screenshots. Use explicitly labeled generic illustrations only when appropriate.

### 6.6 Achievements, education and certifications

- Show only confirmed data. Include certificate thumbnails or public verification links only if provided and approved. Empty categories remain hidden.
- Animate cards with a soft reveal and restrained border illumination. Do not create invented metrics or testimonials.

### 6.7 Gallery / professional media

- Use owner-approved hospitality, project and creative images. Lazy-load responsive thumbnails; keyboard-accessible lightbox; optional subtle image-plane depth effect.
- No unauthorized guest photos, private documents or restricted workplace photography.

### 6.8 CV / recruiter quick view

- Present an HTML resume with visible structured headings and a print-friendly stylesheet. Keep recruiter content independent of the 3D canvas.
- Download the approved PDF CV using a real base-aware local link, with file size if known. Hide button if unavailable and show contact alternative.
- Provide a print action using `window.print()` and a reduced-motion, high-contrast recruiter mode. Do not generate a fake PDF or require a visitor account.

### 6.9 Contact / final scene

- End with the sculpture settling into an elegant gold ring or calm node cluster, subtle lighting and a clear contact CTA.
- Display only approved email/social links. Add copy-email button with accessible feedback when an email exists.
- If no contact endpoint is configured, use `mailto:` or display approved contact links. GitHub Pages cannot process form submissions itself. Optional real third-party form service only with owner consent, configured endpoint and privacy disclosure; show success only after successful response, not after clicking submit. Never embed server secrets.
- Footer: owner name, navigation, real social links, last updated only if actually tracked, and back-to-top button.

## 7. ADVANCED ANIMATION SYSTEM — REQUIRED IMPLEMENTATION MATRIX

Create `docs/ANIMATION_MATRIX.md` that records for every effect its section, implementation, quality tiers, reduced-motion alternative, test evidence and status. Implement the core effects first, then advanced effects after profiling. Every advanced effect must either be implemented and tested or recorded as intentionally omitted with a concrete reason. Do not mark an effect complete based on a screenshot or library install.

| Effect | Where / implementation intent | Fallback |
| --- | --- | --- |
| Cinematic 3D hero | Procedural geometry + PBR lighting + camera entrance | SVG/CSS artwork |
| Scroll-driven camera | Spline interpolation synchronized to document scroll | Fixed composition |
| Morphing geometry | Interpolated vertex targets or controlled shape transition | Crossfade |
| GPU particle field | Instanced/point geometry, noise-based movement | Fewer particles or static gradient |
| Pointer-reactive scene | Smoothed pointer uniforms and low-angle tilt | Disabled on touch/reduced motion |
| Fluid distortion | Localized shader-based displacement; no distortion of essential text | Static texture |
| Custom shader gradients | GLSL or compatible TSL noise, rim light, subtle flow | CSS gradients |
| Fresnel/rim highlights | Physical material or shader | Simple material |
| Environment reflections | Small licensed HDRI or procedural environment | Basic directional lighting |
| Bloom | Selective luminous highlights, restrained intensity | Disabled |
| Depth of field | Only in decorative scene, never essential text | Disabled |
| Volumetric-style light | Low-cost fog/light cones or tested high-tier implementation | CSS radial light |
| Ambient occlusion | Optional profiled post-process/contact shadows | Baked/simple shadows |
| Soft shadows | Limited shadow casters, controlled map resolution | Blob shadow |
| Scroll-linked reveals | GSAP ScrollTrigger with cleanup | Immediate visibility |
| Text masks and staggering | Accessible wrapping, grapheme-aware | No animation |
| Magnetic buttons | Fine pointer only, small offset | Standard buttons |
| Tilt cards | Controlled CSS transform/perspective | Flat cards |
| Image reveal | CSS clip-path or mask, no layout shift | Simple image |
| Animated timeline path | SVG stroke or 3D spline | HTML timeline |
| Skill constellation | GPU-friendly connected nodes | HTML list |
| Project transition | Shared-element-like transform or CSS dialog reveal | Instant dialog |
| Navigation feedback | Underline/progress indicator and active section | Standard state |
| Custom cursor | Optional desktop-only decorative cursor ring; native cursor retained | Native cursor |
| Section transition | Subtle synchronized light/material evolution | No transition |
| Quality adaptation | Frame-time sampling and device capability | Manual Low mode |
| Ambient scene pause | Visibility/intersection-driven render throttling | Static scene |
| Optional audio | OFF by default, owner-approved local audio only | Silent |

**Animation engineering rules:**

- Prefer one shared WebGL canvas for main scene transitions. Additional canvases only if measured and justified; avoid exhausting GPU contexts.
- Keep DOM/React content separate from the render loop. Update uniforms, transforms and refs directly in frame callbacks; do not set React state on every frame.
- Use delta-time independent damping, stable seeded particles, shared geometries/materials and capped device pixel ratio. Avoid allocations inside frame loops.
- Use GSAP for explicit orchestration of DOM and scene progress. Scope animations to components and revert on teardown, resize or breakpoint changes. Use `gsap.matchMedia()` rather than deprecated ScrollTrigger media APIs.
- Use native scrolling by default; optional smooth-scroll adapter only if keyboard, anchor links, browser find and mobile scrolling remain correct. Never hijack the wheel or back button. Limit sticky/pinned effects to wide-screen layouts.
- Do not synchronize multiple libraries to conflicting clocks. Do not animate layout-heavy properties every frame.
- Avoid flashing, strobing, intense camera rotations, rapid zooms and perpetual distracting motion. Offer pause/reduced-motion controls.
- Preserve readable contrast over backgrounds. All interactive elements must work during and after animations.
- Dispose geometries, textures, materials, render targets, timers, observers, event listeners and GSAP timelines. Handle context loss and restore/fallback.

## 8. RESPONSIVE, ACCESSIBLE AND PERFORMANCE-FIRST DELIVERY

### 8.1 Device strategy

Support mobile portrait from 320 CSS px, mobile landscape, tablets, laptops, desktop and ultrawide. Optimize touch targets (44 CSS px where practical), safe-area insets, fluid typography, dynamic viewport units with fallback, portrait/landscape layout, no horizontal page overflow. No desktop-only interaction for essential content.

| Tier | Initial budgets (tune using measurements) |
| --- | --- |
| High | DPR up to 1.75; 3k–10k particles; selected post-processing; target 60 FPS |
| Medium | DPR up to 1.25–1.5; 1k–3k particles; restrained effects; target 45–60 FPS |
| Low | DPR 1; 300–1k particles; no costly post-processing; target at least 30 FPS |
| Static / reduced | HTML/CSS/SVG, no continuous render loop or camera travel |

Quality levels: Auto, High, Balanced, Low, Static. Persist user selection locally. Auto quality starts conservatively on mobile, samples frame timing with hysteresis to prevent constant tier changes, and degrades gracefully. Do not fingerprint devices or make GPU detection a prerequisite for content. Manual controls override Auto; OS reduced-motion preference wins over default animation unless deliberately changed through an explicit motion preference. Do not override OS preference silently.

### 8.2 Performance targets (goals, not claimed measurements)

- Core Web Vitals goals: LCP ≤ 2.5 s, CLS ≤ 0.1, INP ≤ 200 ms at the 75th percentile when field data exists. Lab measurements are proxies, not field verification.
- Target production Lighthouse mobile scores: Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95, SEO ≥ 95. Record actual results and environment; never invent scores. If a target is missed, optimize and document remaining tradeoffs.
- Aim for initial compressed critical HTML/CSS/JS ≤ 300 KB excluding deferred 3D; load the 3D bundle asynchronously. Aim for compressed deferred 3D code ≤ 700 KB; measure and document reasonable exceptions. Avoid large above-fold assets; progressive image loading.
- Use AVIF/WebP for photos, SVG for icons and procedural geometry for the hero. If a GLB is needed, optimize meshes and use compatible Draco/Meshopt and KTX2 compression where appropriate; lazy-load with correct decoder paths.
- Lazy-load below-fold media/3D modules, preload only truly critical assets, avoid multiple font families/weights in initial transfer, and subset English/Bengali fonts as appropriate.
- Suspend visual work when hidden or out of view. Provide an explicit Lite mode that never downloads optional 3D code if selected before initialization.
- Keep no-JS output useful: generate static or prerendered HTML for public content, or a build-generated fallback HTML summary with actual approved contact/experience. Avoid a blank shell.

### 8.3 Accessibility

Target WCAG 2.2 AA. Use semantic headings, landmarks, visible keyboard focus, skip navigation, descriptive alt text, adequate text contrast, 200% zoom support, `prefers-reduced-motion`, proper dialog focus trapping and restoration, Escape to close, `aria-live` only for useful status, correct `lang`, touch alternatives and screen-reader-friendly controls. Decorative canvas must be hidden from assistive technologies; information lives in HTML. Do not claim full WCAG compliance solely from automated checks; perform manual checks as well.

## 9. FILE AND MODULE ARCHITECTURE

Create a clean, maintainable repository similar to the following. Adapt where necessary and document any changes.

```text
rahul-portfolio/
├── .github/workflows/
│   ├── ci.yml
│   └── deploy.yml
├── public/
│   ├── assets/{images,models,textures,fonts}/
│   ├── resume/                 # approved public CV only
│   ├── favicon.svg
│   └── og-image.webp
├── src/
│   ├── app/{App.tsx,providers.tsx}
│   ├── components/{layout,ui,sections}/
│   ├── scene/
│   │   ├── SceneRoot.tsx
│   │   ├── renderer/{WebGLScene.tsx,WebGPUScene.tsx,StaticScene.tsx}
│   │   ├── objects/{SignatureSculpture,Particles,CareerPath}/
│   │   ├── shaders/
│   │   ├── effects/
│   │   └── camera/
│   ├── animation/{scrollController.ts,motionPolicy.ts}
│   ├── content/{profile.ts,experience.ts,skills.ts,projects.ts,media.ts}
│   ├── i18n/{en.ts,bn.ts,index.ts}
│   ├── hooks/
│   ├── lib/{assets.ts,capabilities.ts,quality.ts,seo.ts}
│   ├── styles/{tokens.css,global.css,print.css}
│   ├── types/
│   └── main.tsx
├── scripts/{validate-content.mjs,generate-seo.mjs}
├── tests/{unit,e2e}/
├── docs/{TECH_STACK.md,ANIMATION_MATRIX.md,TEST_REPORT.md,CONTENT_GUIDE.md}
├── .gitignore
├── .nvmrc
├── index.html
├── package.json
├── package-lock.json
├── vite.config.ts
├── tsconfig.json
├── eslint.config.js
├── playwright.config.ts
├── THIRD_PARTY_NOTICES.md
├── MASTER_PROJECT.md
└── README.md
```

WebGPUScene is required only if the enhanced tier passes the compatibility and performance gates; otherwise record why it is omitted. Keep source code strongly typed and separate content from visual implementation. Use a single source of truth for profile and locale-specific content. Define types such as `Profile`, `Experience`, `Project`, `SkillGroup`, `SocialLink`, `MediaItem`, `VerificationStatus`, `QualityTier`. Provide a nontechnical editing guide for updating career information, CV, project details, images, contact links and translations. Changes should not require rewriting a component.

## 10. SEO, SOCIAL PREVIEWS AND SECURITY

- Build meaningful static title/description, Open Graph, Twitter/X metadata, favicon, robots.txt and sitemap.xml using the actual public base URL. Use absolute social-preview URLs. Make an original social cover; no unauthorized portrait.
- Add valid JSON-LD `Person` structured data with only approved fields, verified public links and no hidden sensitive information. Keep English primary metadata unless locale-specific pages are built.
- Pre-render or generate core content and metadata at build time. Use anchor-based navigation for the single-page site, not history routes that produce 404s on direct GitHub Pages loads. If separate pages are needed, generate actual static pages or use hash routing with documented limitations.
- No secret keys in `VITE_*` variables; anything bundled into client JS is public. Do not store credentials in repo, localStorage or client code. Use minimal CI permissions. Avoid remote script injection and unsafe HTML. Sanitize untrusted content if introduced.
- No tracking by default. Any analytics requires explicit owner approval and appropriate disclosure. External links opened in a new tab use suitable `rel` protections.
- Validate public data at build time: broken asset references, missing translations, empty/invalid links, placeholder text and unapproved professional claims. Keep draft content out of the production bundle and git if private.

## 11. GITHUB PAGES DEPLOYMENT — MANDATORY

Suggested repository: `rahul-portfolio` under the owner's confirmed GitHub account. This is a default proposal, not a created repository.

For a project repository, the expected address is `https://<username>.github.io/rahul-portfolio/`. If the owner confirms `rahul-net`, the proposed address is `https://rahul-net.github.io/rahul-portfolio/`. The address is not live until deployment succeeds. Alternatively, a repository called `<username>.github.io` can serve a root site; verify that it does not replace any existing site.

### 11.1 Vite base-path handling

Set `base` to the correct project path. Use a CI-provided `VITE_BASE_PATH` and `VITE_SITE_URL`. Example baseline, to adapt to the actual scaffold:

```ts
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', 'VITE_');
  return {
    plugins: [react()],
    base: env.VITE_BASE_PATH || '/',
    build: { target: 'es2022' },
  };
});
```

Use imported assets where possible, and `import.meta.env.BASE_URL` for files in `public/` (e.g., `import.meta.env.BASE_URL + 'resume/rahul-devdas-cv.pdf'`). Never hard-code `/assets/...` for a project-site deployment. Ensure GLTF texture URLs, font URLs, shader textures, CSS, WASM decoders, CV download, icons, and social metadata work below the repository path. Test the production build at a nested URL and at root. Confirm browser target suitability; adapt target if needed.

### 11.2 GitHub Actions deployment workflow

Generate `.github/workflows/deploy.yml`. The following baseline uses official Pages actions and obtains the actual base path from Pages configuration. Before committing, check the current official Vite and GitHub Pages guides for supported action versions, pin actions to verified immutable commit SHAs where practical, and keep the workflow compatible with the chosen Node version. No personal access token is necessary for standard Pages deployment.

```yaml
name: Deploy portfolio to GitHub Pages
on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: false

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with:
          node-version-file: .nvmrc
          cache: npm
      - id: pages
        uses: actions/configure-pages@v6
      - run: npm ci
      - run: npm run lint
      - run: npm run typecheck
      - run: npm run test:unit
      - run: npm run validate:content
      - run: npm run build
        env:
          VITE_BASE_PATH: ${{ steps.pages.outputs.base_path }}/
          VITE_SITE_URL: ${{ steps.pages.outputs.base_url }}
      - uses: actions/upload-pages-artifact@v5
        with:
          path: dist
  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v5
```

The CI configuration must define every script it invokes. Verify that `base_path` is empty for root and is correctly normalized to a single leading/trailing slash for project sites; normalize if provider behavior changes. Verify Pages outputs and action tags at implementation time. Generate `robots.txt`, sitemap and Open Graph URLs for the actual deployment URL, not localhost. Keep a separate read-only pull-request CI workflow for lint, types, unit tests, build and smoke tests, plus Playwright browser installation where needed.

### 11.3 Owner publishing instructions

1. Create a new GitHub repository named `rahul-portfolio` (public for standard free GitHub Pages use). Review all source files for private data before publishing.
2. Upload/push the complete generated project, not just this Markdown brief. Commit `.github/workflows/deploy.yml`, `.nvmrc` and lockfile.
3. In the repository, open Settings → Pages → Build and deployment → Source → GitHub Actions.
4. Push to `main` or run the Deploy workflow from the Actions tab. Check logs; authorize any required environment approval.
5. Open the actual Pages URL displayed in the deployment result. Check all links, CV download, portrait, language, mobile performance and nested asset paths.
6. For later updates, edit the content files and push to `main`; the workflow builds and deploys automatically.

Example git commands (only for a new project repository; replace account name and do not overwrite an existing remote):

```bash
npm ci
npm run dev
# Stop dev server before continuing, or run these in another terminal.
npm run lint
npm run typecheck
npm run test:unit
npm run validate:content
npm run build
npm run preview
# After local checks, create the GitHub repository and push:
git init
git add .
git commit -m "Build immersive professional portfolio"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/rahul-portfolio.git
git push -u origin main
```

Do not force-push or overwrite an existing repository. If a GitHub integration is unavailable, deliver the complete project files and manual publishing instructions; do not claim to have published it. A custom domain is optional, never a requirement. GitHub Pages serves static assets, not a Node.js server or database.

## 12. EXECUTION PHASES AND ACCEPTANCE GATES

### Phase 0 — Audit and scaffold

Inspect repository, package compatibility, asset inventory, and owner data. Create `README.md`, initial architecture, verification status, design tokens and working Vite scaffold. Confirm local dev/build works. Preserve any existing valid work.

### Phase 1 — Functional portfolio

Implement all public sections with typed content, English/Bengali translations, nav, CV logic, contact, quick view, print style, responsive layout, SEO and static fallback. The complete site must work with animation disabled. Confirm no unapproved claims or placeholder links.

### Phase 2 — Signature 3D

Build procedural sculpture, scene lighting, camera and quality manager, static fallback, WebGL context error handling. Integrate GSAP scroll progression and core visual effects. Test GPU and non-GPU paths; profile before adding more effects.

### Phase 3 — Advanced motion

Implement animation matrix in priority order, optional high-tier shader and post-processing effects, desktop-only enhancements, project transitions, touch alternatives and reduced motion. Add WebGPU only after an isolated proof of compatibility. Record effect status and actual measurements.

### Phase 4 — Production hardening

Optimize assets and bundle, verify accessibility and translations, check public data, test nested path and real production build. Run CI-equivalent commands, Playwright, mobile emulation, reduced-motion and static paths. Fix issues before deployment.

### Phase 5 — GitHub delivery

Complete README, content editing guide, third-party licenses, test report, workflow and version documentation. Commit only public-safe files. If authorized GitHub access exists, create or update the designated repository without destructive actions, enable Pages where permitted and verify the deployed URL. Otherwise provide a complete ZIP or repository-ready folder and exact manual steps. This Markdown document alone is not a deployed website.

## 13. TEST PLAN AND DEFINITION OF DONE

Create and run tests with actual tooling. Record date, environment, commands, pass/fail counts, screenshots where possible, observed performance, and any blocked checks in `docs/TEST_REPORT.md`.

- [ ] Clean `npm ci`, lint, typecheck, unit tests, content validation and `npm run build` pass.
- [ ] Production preview loads at root and repository subpath; no 404 asset requests or critical console errors.
- [ ] Hero name and professional summary visible before 3D initializes; no indefinite loader.
- [ ] All visible section links and CTA buttons work with keyboard and touch.
- [ ] Language switch updates content, labels and document language; Bengali text does not clip or break graphemes.
- [ ] Recruiter quick view, print stylesheet and actual CV download work (or absent CV is handled truthfully).
- [ ] Project filter, case study dialog, focus trap, Escape and focus restoration pass.
- [ ] Approved contact links work; any configured form handles success/failure accurately.
- [ ] 320, 360, 390, 768, 1024, 1440 and 1920 CSS px viewports have no unintended horizontal overflow; mobile landscape checked.
- [ ] Chromium, Firefox and WebKit tests run where available; real Android/iOS testing reported separately from emulation.
- [ ] WebGL failure, context loss, WebGPU unavailable, reduced motion, static mode and slow network degrade gracefully.
- [ ] Visibility changes and unmounting do not leak WebGL contexts, listeners or animation timelines.
- [ ] Accessibility automated checks and manual keyboard/contrast/zoom checks documented.
- [ ] Performance budgets measured and actual results recorded; remaining limitations disclosed.
- [ ] SEO metadata, social image, sitemap and structured data validated against real site URL.
- [ ] No sensitive data, unapproved credentials, fake testimonials, claims, placeholder links or private photos in public repository/build.
- [ ] GitHub Actions workflow uses compatible actions and Node; real deployment verified if authorized.
- [ ] README contains setup, editing, testing, deployment, asset replacement and rollback instructions.

**Mandatory:** Do not mark blocked or unrun tests as passed. An absent photo/CV, lack of GPU hardware, unavailable GitHub credentials, or an unconfirmed claim must be listed as a limitation. A functional fallback is preferable to a broken premium feature.

## 14. FINAL DELIVERABLES FROM THE IMPLEMENTING AI

Provide:

1. Complete repository-ready source code and optimized public-safe assets.
2. Working local and production build, `package-lock.json`, GitHub Actions deployment and CI workflow.
3. Editable typed profile and project data, English/Bengali localization, and a content guide.
4. Full animation matrix with implementation and fallback status.
5. Actual test report, measured performance and compatibility report, known limitations.
6. A downloadable repository ZIP or actual GitHub repository URL (only if created with permission).
7. Actual public GitHub Pages URL if verified; otherwise precise owner publishing steps and a clearly labeled expected URL.
8. A concise list of missing owner assets or confirmations and the exact files where they should be supplied.

Do not respond with only sample snippets, an explanation or a roadmap. Build the deliverables. Make the result striking in motion, credible in content, excellent on mobile, accessible in static mode, maintainable and ready for GitHub Pages.

## 15. OWNER HANDOFF CHECKLIST

The owner should review and provide the following before final public release:

- [ ] Current professional CV, approved for public download and stripped of unnecessary sensitive data.
- [ ] High-resolution professional portrait, plus approved gallery/project screenshots.
- [ ] Confirmed job titles, employer names, dates, duties, qualifications and achievements. Resolve any 2023 date overlap in career records.
- [ ] Approved project descriptions, ownership/status, GitHub repositories and live demo links.
- [ ] Professional email and approved LinkedIn or other social links.
- [ ] GitHub account/repository name and permission to publish, if asking the AI to deploy.
- [ ] Preferred accent colors, optional theme or typography changes (defaults are provided in this document).

Unprovided assets should not prevent the AI from building a usable prototype. Public release must omit private, unverified or unfinished content rather than inventing it.

## 16. OFFICIAL TECHNICAL REFERENCES

Checked on 14 December 2026; recheck when implementing because package and action versions change.

- Three.js official latest release: https://github.com/mrdoob/three.js/releases/latest
- Three.js docs and examples: https://threejs.org/docs/ and https://threejs.org/examples/
- WebGPU renderer guide: https://threejs.org/manual/pages/webgpurenderer
- React Three Fiber repository and compatibility notes: https://github.com/pmndrs/react-three-fiber
- React Three Fiber docs: https://r3f.docs.pmnd.rs/
- Vite static deployment guide: https://vite.dev/guide/static-deploy
- GSAP ScrollTrigger: https://gsap.com/docs/v3/Plugins/ScrollTrigger/
- GSAP media-query lifecycle: https://gsap.com/docs/v3/GSAP/gsap.matchMedia()/
- GitHub Pages documentation: https://docs.github.com/en/pages
- Accessibility standard: https://www.w3.org/TR/WCAG22/

---

**START IMPLEMENTATION NOW.** Build the real project according to this document. Validate each phase before advancing. Prioritize verified professional content, robust rendering, graceful fallback and a working GitHub Pages deployment over decorative complexity.
