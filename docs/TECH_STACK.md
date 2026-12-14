# Tech Stack

Checked against npm on 14 December 2026; mutually compatible stable releases only.
No `--force` / `--legacy-peer-deps` was used.

| Package | Version | Notes |
| --- | --- | --- |
| Node.js | 24 (`.nvmrc`) | Vite 8 requires `^20.19.0 \|\| >=22.12.0` |
| React / React DOM | 19.3.1 | R3F 9.8 peer range: `>=19 <19.4` |
| TypeScript | 6.0.3 | Pinned to 6.0.x: typescript-eslint 8.76 peer range is `>=4.8.4 <6.1.0` (TypeScript 7 not yet supported) |
| Vite | 8.4.3 | Rolldown-based; `manualChunks` splits deferred 3D + motion |
| @vitejs/plugin-react | 6.3.1 | Peer: Vite `^8.0.0` |
| three | 0.187.0 (r187) | Latest stable at build time |
| @react-three/fiber | 9.8.2 | Peer: three `>=0.156`, React 19 |
| @react-three/drei | 10.7.9 | Used for procedural `Environment`/`Lightformer` (no remote HDRI) |
| @react-three/postprocessing | 3.2.2 | Bloom + Vignette, High tier only |
| GSAP / @gsap/react | 3.15.1 / 2.1.2 | ScrollTrigger reveals via `gsap.matchMedia()` |
| lucide-react | 1.91.0 | Brand icons removed upstream; generic icons used |
| Fontsource | Cormorant Garamond 5.3.1, Inter 5.3.2, Noto Sans Bengali 5.3.1 | Self-hosted, subset by unicode-range |
| ESLint / typescript-eslint | 10.17.0 / 8.76.0 | Flat config |
| Vitest | 5.1.2 | Unit tests (node environment) |
| Playwright | 1.66.0 | E2E (Chromium + Pixel 7 emulation) |

## Renderer architecture

- **WebGL2** is the shipping renderer (Three.js via React Three Fiber), lazy-loaded
  after first paint so hero HTML is usable before the 3D bundle arrives.
- **WebGPU/TSL tier: intentionally omitted.** The R3F + postprocessing stack used here
  targets WebGL; combining WebGL-only ShaderMaterial/EffectComposer pipelines with a
  WebGPU renderer is explicitly out of scope per the spec, and no WebGPU hardware was
  available in the build environment to pass the compatibility/performance gates.
  Recorded in `docs/ANIMATION_MATRIX.md`. The scene code is isolated under
  `src/scene/` so a WebGPU adapter can be added later without touching content.
- **Static fallback**: CSS-gradient scene, no render loop, 3D code never downloaded
  (reduced motion, Static quality, light recruiter theme, WebGL2 unavailable, or
  context loss).

## Bundle budget (measured 14 Dec 2026, production build)

- Critical JS: index 257.5 kB (gzip 80.0 kB) + motion 113.3 kB (gzip 44.5 kB) ≈ **124 kB gzip** (target ≤ 300 kB)
- Deferred 3D: scene-3d 1,105 kB (gzip 306 kB) + WebGLScene 7.6 kB ≈ **309 kB gzip** (target ≤ 700 kB)
- CSS: 29.6 kB (gzip 5.3 kB)
