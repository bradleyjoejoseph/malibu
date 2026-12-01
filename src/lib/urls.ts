/**
 * Prefix an internal path with the configured Astro base URL so links work
 * both at `/` locally and under `/malibu/` on GitHub Pages.
 */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${base}${cleanPath}` || '/';
}

export const SITE_TITLE = 'Malibu';
export const SITE_DESCRIPTION =
  'A casual learning log, notes, and occasional video write-ups by Bradley Joe (Joseph).';
export const AUTHOR_NAME = 'Bradley Joe (Joseph)';
