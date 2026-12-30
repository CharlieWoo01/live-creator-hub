/** Prefix a root-relative path with the base path, which GitHub Pages needs. */
export const withBase = (path: string) => import.meta.env.BASE_URL.replace(/\/$/, '') + path;
