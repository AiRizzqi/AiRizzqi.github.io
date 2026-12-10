/**
 * Prefix internal paths with Astro's configured base URL so links and assets
 * resolve correctly both at root (/) and on repository subpaths (/repo/).
 */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.endsWith('/')
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`;
  const clean = path.startsWith('/') ? path.slice(1) : path;
  return `${base}${clean}`;
}
