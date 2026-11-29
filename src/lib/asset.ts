/**
 * Prefix for files served from /public.
 *
 * On GitHub Pages the site lives under /karami/, so asset URLs must be
 * prefixed with that base (set NEXT_PUBLIC_ASSET_BASE=/karami when building).
 * Locally it stays empty and assets resolve to /images/... as usual.
 */
export function asset(path: string): string {
  const base = process.env.NEXT_PUBLIC_ASSET_BASE ?? "";
  return `${base}${path}`;
}
