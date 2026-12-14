/** Generates robots.txt + sitemap.xml for the actual deployment URL. */
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const siteUrl = (process.env.VITE_SITE_URL || 'https://rahul-net.github.io/rahul-portfolio/').replace(/\/?$/, '/');
const today = new Date().toISOString().slice(0, 10);

writeFileSync(
  join(root, 'public/robots.txt'),
  `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}sitemap.xml\n`,
);
writeFileSync(
  join(root, 'public/sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>${siteUrl}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>1.0</priority>\n  </url>\n</urlset>\n`,
);
console.log(`SEO files generated for ${siteUrl}`);
