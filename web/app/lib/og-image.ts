/*
 * Builds the URL for a page's social card. Pages call this in their metadata
 * rather than repeating the query-string assembly, so the parameter names stay
 * in one place if /og ever changes shape.
 *
 * Relative is deliberate: `metadataBase` in app/layout.tsx resolves it against
 * the deployed origin, so this works in preview deploys and locally without
 * anything hard-coding the hostname.
 */
export function ogImage(title: string, eyebrow?: string): string {
  const params = new URLSearchParams({ title });
  if (eyebrow) params.set("eyebrow", eyebrow);
  return `/og?${params.toString()}`;
}
