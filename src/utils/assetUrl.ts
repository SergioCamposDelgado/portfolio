/**
 * Resolves a file inside `public/` against Vite's configured `BASE_URL`
 * so assets and CV PDFs load identically at `/` and `/portfolio/`.
 */
export function assetUrl(relativePath: string): string {
  const clean = relativePath.startsWith('/') ? relativePath.slice(1) : relativePath;
  const base = import.meta.env.BASE_URL || '/';
  return `${base.endsWith('/') ? base : `${base}/`}${clean}`;
}
