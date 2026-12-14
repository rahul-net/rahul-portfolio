/** Base-aware URL for files in public/ (works under the GitHub Pages subpath). */
export function publicAsset(path: string): string {
  return import.meta.env.BASE_URL + path.replace(/^\//, '');
}

export const SITE_URL =
  (import.meta.env.VITE_SITE_URL as string | undefined) ??
  'https://rahul-net.github.io/rahul-portfolio/';
