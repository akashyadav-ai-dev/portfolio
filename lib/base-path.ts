// Single source of truth for the deploy sub-path, shared between
// `next.config.ts` (server/build time) and client components that build raw
// `<img src>` paths by hand — those are the only places Next.js does *not*
// automatically prepend `basePath` for (unlike `next/link`/`next/image`).
// Set NEXT_PUBLIC_BASE_PATH="" to build for the domain root instead of a
// GitHub Pages project sub-path.
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "/portfolio"

export function withBasePath(path: string): string {
  if (!path.startsWith("/")) return path
  return `${basePath}${path}`
}
