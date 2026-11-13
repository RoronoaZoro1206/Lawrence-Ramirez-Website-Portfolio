/**
 * Build-time helpers that turn the relative social sharing image into an absolute URL.
 * Link previews (Open Graph / Twitter cards) need absolute URLs, and the production
 * domain is only known on the host, so it is read from the build environment.
 */

/** Accepts a bare public hostname (no scheme, path, port, or credentials) and returns its HTTPS origin. */
export function resolveProductionOrigin(host?: string | null): string | undefined {
  const candidate = (host ?? '').trim().toLowerCase();
  if (!/^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/.test(candidate)) {
    return undefined;
  }
  return `https://${candidate}`;
}

/**
 * Rewrites root-relative `og:image` / `twitter:image` values to absolute URLs and adds
 * `og:url` and a canonical link. Returns the HTML unchanged when no valid host is known.
 */
export function absolutizeSocialMeta(html: string, host?: string | null): string {
  const origin = resolveProductionOrigin(host);
  if (!origin) return html;

  const withImages = html.replace(
    /(<meta\s+(?:property="og:image"|name="twitter:image")\s+content=")(\/[^"]*)(")/g,
    (_match, before: string, path: string, after: string) => `${before}${origin}${path}${after}`,
  );
  const canonicalTags = [
    `<meta property="og:url" content="${origin}/" />`,
    `<link rel="canonical" href="${origin}/" />`,
  ].join('\n    ');

  return withImages.replace('</head>', `  ${canonicalTags}\n  </head>`);
}
