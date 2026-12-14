# Animation Matrix

Every effect from MASTER_PROJECT.md §7: implementation, quality tiers,
reduced-motion alternative, and honest status. "Implemented" means code exists
and the build passes; visual/FPS verification limits are in `docs/TEST_REPORT.md`.

| Effect | Implementation | Tiers | Reduced-motion / fallback | Status |
| --- | --- | --- | --- | --- |
| Cinematic 3D hero | Procedural gold torus rings + icosahedron core, PBR physical material, camera entrance dolly (`SignatureSculpture`, `CameraRig`) | All 3D tiers | SVG/CSS static scene | Implemented |
| Scroll-driven camera | Scroll progress ref + damped camera z/x/y (`scrollState`, `CameraRig`) | All 3D tiers | Fixed composition | Implemented |
| Morphing geometry | Instanced nodes interpolate ring layout ↔ sphere layout by scroll phase | All 3D tiers (36–90 nodes) | Crossfade via static scene | Implemented |
| GPU particle field | Custom GLSL points shader, seeded positions, noise-like sway (`Particles`) | High 6000 / Balanced 2500 / Low 700 | Static gradient | Implemented |
| Pointer-reactive scene | Smoothed pointer tilt on sculpture + camera | Fine pointer; harmless on touch | Disabled with motion off | Implemented |
| Fluid distortion | — | — | Static texture | **Omitted**: risk to text legibility + GPU cost on low-end phones; decorative value low vs. bloom/particles already present |
| Custom shader gradients | Particle GLSL gradient/alpha falloff; CSS radial gradients in static scene | All | CSS gradients | Implemented |
| Fresnel/rim highlights | `meshPhysicalMaterial` clearcoat + emissive + env reflections | All 3D tiers | Simple material in static scene | Implemented |
| Environment reflections | drei `Environment` + `Lightformer`s rendered locally (no remote HDRI) | All 3D tiers | Directional/point lights remain | Implemented |
| Bloom | `@react-three/postprocessing` Bloom, restrained intensity | High only | Disabled below High | Implemented |
| Depth of field | — | — | Disabled | **Omitted**: blurs decorative scene edges unpredictably on mobile GPUs; vignette gives the cinematic falloff instead |
| Volumetric-style light | Fog + point lights + CSS radial light in static scene | All | CSS radial light | Implemented (low-cost variant) |
| Ambient occlusion | — | — | Simple shading | **Omitted**: post-process cost not justified for one sculpture; contact grounding not needed in a floating composition |
| Soft shadows | Directional shadow, single caster group | High only | No shadows below High | Implemented |
| Scroll-linked reveals | GSAP ScrollTrigger + `gsap.matchMedia()`, once-only, cleanup on teardown | Motion on | Immediate visibility | Implemented |
| Text masks and staggering | Hero lines are whole semantic elements (no grapheme splitting, Bengali-safe); reveal fade/translate | Motion on | No animation | Implemented (conservative variant) |
| Magnetic buttons | — | — | Standard buttons | **Omitted**: hover-only micro-interaction with accessibility risk; buttons use transform hover instead |
| Tilt cards | Project cards, fine-pointer only, ≤6°, motion-gated | Desktop | Flat cards | Implemented |
| Image reveal | Monogram panel reveal; no photos supplied yet | Motion on | Simple appearance | Implemented (no gallery media yet) |
| Animated timeline path | 3D Catmull-Rom spline + travelling light point synced to scroll (`CareerPath`); HTML timeline always present | All 3D tiers | HTML timeline | Implemented |
| Skill constellation | Node constellation morph in sculpture; HTML skill tags are the real interface | All 3D tiers | HTML list | Implemented |
| Project transition | Native `<dialog>` with backdrop blur; focus trap + Escape + focus restore | All | Instant dialog | Implemented |
| Navigation feedback | Active-section underline via IntersectionObserver | All | Standard state | Implemented |
| Custom cursor | — | — | Native cursor | **Omitted**: native cursor retained for recruiter usability |
| Section transition | Sculpture position/morph evolves continuously across sections | All 3D tiers | No transition | Implemented |
| Quality adaptation | Auto tier from viewport/cores/memory + frame-time `QualityGovernor` with hysteresis; manual override persisted | Auto | Manual Low/Static | Implemented |
| Ambient scene pause | `frameloop` stops when tab hidden; context-loss falls back to static | All | Static scene | Implemented |
| Optional audio | — | — | Silent | **Omitted**: no owner-approved audio supplied; silent by design |
| WebGPU/TSL tier | — | — | WebGL2 | **Omitted**: see `docs/TECH_STACK.md` — gates (hardware test + pipeline isolation) not met in build environment |

## Engineering rules honoured

- One shared WebGL canvas, fixed behind content, `pointer-events: none`, `aria-hidden`.
- No React state updates inside frame loops; scroll/pointer via mutable refs.
- Delta-time damping (`THREE.MathUtils.damp`), seeded particles, capped DPR per tier.
- Native scrolling; no wheel hijack, no scroll locking, no pinned sections.
- GSAP scoped with `useGSAP` + `matchMedia` revert on teardown/breakpoint change.
- Context loss → static fallback; geometries/materials disposed by R3F on unmount.
