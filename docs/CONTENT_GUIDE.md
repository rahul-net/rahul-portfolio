# Content Guide (nontechnical editing)

All public content lives in `src/content/` and `src/i18n/`. You never need to
edit a component to update career information.

## Update your role, summary or contact

Edit `src/content/profile.ts`. Every text field has `en` and `bn` versions —
update both. Employer names stay in English in both languages.

## Add or correct a job

Edit `src/content/experience.ts`. Copy an existing entry, change role, employer,
location, dates and responsibilities. Set `current: true` only for the present
job. When dates/titles are confirmed against your CV, change
`verificationStatus` to `'confirmed'`.

## Add a project or a real link

Edit `src/content/projects.ts`. Set `status` honestly (`live`, `prototype`,
`in-development`, `concept`, `archived`). Only add `demoUrl` / `repoUrl` when the
real public URL exists — buttons appear automatically. Never paste a placeholder
link; `npm run validate:content` will fail the build.

## Publish your CV

1. Prepare a public-safe PDF (remove passport/ID numbers, exact home address,
   anything private).
2. Save it as `public/resume/rahul-devdas-cv.pdf`.
3. In `src/content/profile.ts` set `cvPath: 'resume/rahul-devdas-cv.pdf'`.
4. The Download CV buttons appear automatically.

## Add your portrait

1. Save an approved photo as `public/assets/images/portrait.webp`
   (strip location metadata first).
2. In `src/content/profile.ts` set `portraitPath: 'assets/images/portrait.webp'`.
3. It replaces the gold monogram in the About section.

## Change UI wording / translations

`src/i18n/en.ts` and `src/i18n/bn.ts` must keep identical keys — a unit test
enforces this. Bengali text is never split into characters, so conjuncts stay intact.

## Before publishing any change

```bash
npm run validate:content
npm run test:unit
npm run build
```

Then commit and push to `main` — GitHub Actions deploys automatically.
