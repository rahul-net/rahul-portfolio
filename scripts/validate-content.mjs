/**
 * Build-time content validation (MASTER_PROJECT.md §10):
 * - no placeholder text or fake links in public content
 * - every external URL is https and well-formed
 * - English/Bengali pairs present in content + i18n files
 * - referenced public assets exist; CV/portrait may be null (hidden UI)
 * - no invented skill percentages
 */
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const errors = [];
const warnings = [];

function read(rel) {
  return readFileSync(join(root, rel), 'utf8');
}
function walk(dir) {
  return readdirSync(join(root, dir)).flatMap((name) => {
    const rel = join(dir, name);
    return statSync(join(root, rel)).isDirectory() ? walk(rel) : [rel];
  });
}

const contentFiles = walk('src/content').filter((f) => f.endsWith('.ts'));
const i18nFiles = ['src/i18n/en.ts', 'src/i18n/bn.ts'];
const allText = [...contentFiles, ...i18nFiles, 'index.html'].map(read).join('\n');

for (const bad of ['lorem ipsum', 'example.com', 'your-username', 'YOUR_USERNAME', 'placeholder', 'TODO:', 'href="#"']) {
  if (allText.toLowerCase().includes(bad.toLowerCase())) {
    errors.push(`Placeholder marker found: ${bad}`);
  }
}

const urls = allText.match(/https?:\/\/[^\s'"`)]+/g) ?? [];
for (const url of urls) {
  try {
    const u = new URL(url);
    if (u.protocol !== 'https:') errors.push(`Non-https URL: ${url}`);
  } catch {
    errors.push(`Invalid URL: ${url}`);
  }
}

for (const file of contentFiles) {
  const text = read(file);
  const enCount = (text.match(/\ben:/g) ?? []).length;
  const bnCount = (text.match(/\bbn:/g) ?? []).length;
  if (enCount !== bnCount) {
    errors.push(`${file}: en/bn pair mismatch (${enCount} en vs ${bnCount} bn)`);
  }
}

if (/\b\d{1,3}\s*%/.test(read('src/content/skills.ts'))) {
  errors.push('Skill percentages are not allowed (invented proficiency).');
}

const profile = read('src/content/profile.ts');
for (const field of ['cvPath', 'portraitPath']) {
  const match = profile.match(new RegExp(`${field}:\\s*(null|'([^']+)')`));
  if (!match) {
    errors.push(`profile.${field} not found`);
  } else if (match[2]) {
    if (!existsSync(join(root, 'public', match[2]))) {
      errors.push(`profile.${field} points to missing public asset: ${match[2]}`);
    }
  } else {
    warnings.push(`profile.${field} is null — related UI stays hidden until owner supplies the asset.`);
  }
}

const projects = read('src/content/projects.ts');
const demoUrls = [...projects.matchAll(/demoUrl:\s*'([^']+)'/g)].map((m) => m[1]);
for (const url of demoUrls) {
  if (!url.startsWith('https://')) errors.push(`Project demoUrl not https: ${url}`);
}
if (!projects.includes("status: 'live'")) warnings.push('No live project found.');

for (const asset of ['public/favicon.svg', 'public/og-image.png']) {
  if (!existsSync(join(root, asset))) errors.push(`Missing public asset: ${asset}`);
}

const html = read('index.html');
if (!html.includes('https://rahul-net.github.io/rahul-portfolio/')) {
  errors.push('index.html canonical/OG URLs must use the real deployment URL.');
}
if (!html.includes('application/ld+json')) errors.push('index.html missing JSON-LD.');

warnings.forEach((w) => console.warn(`WARN  ${w}`));
if (errors.length) {
  errors.forEach((e) => console.error(`ERROR ${e}`));
  process.exit(1);
}
console.log(`Content validation passed (${contentFiles.length} content files, ${urls.length} URLs checked).`);
