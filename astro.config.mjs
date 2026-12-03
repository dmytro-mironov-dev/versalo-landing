// @ts-check
import { defineConfig } from 'astro/config';

// GitHub Pages serves a project site at https://<owner>.github.io/<repo>/.
// The deploy workflow sets SITE_URL and BASE_PATH from the repository, so no
// manual edit is needed there. The fallbacks below are only for local builds;
// in CI a missing SITE_URL is an error, so a placeholder can never go live.
if (process.env.CI && !process.env.SITE_URL) {
  throw new Error('SITE_URL must be set when building in CI.');
}
const siteUrl = new URL(process.env.SITE_URL || 'https://example.github.io');
if (siteUrl.protocol !== 'https:') {
  throw new Error(`SITE_URL must use https, got: ${siteUrl.href}`);
}

let basePath = process.env.BASE_PATH ?? '/versalo-landing';
if (!/^(\/[A-Za-z0-9._-]*)?$/.test(basePath)) {
  throw new Error(`BASE_PATH must look like "/repo-name", got: ${basePath}`);
}
// A repository named <owner>.github.io is served from the site root.
if (basePath.toLowerCase() === `/${siteUrl.hostname.toLowerCase()}`) {
  basePath = '/';
}

export default defineConfig({
  // Host names are case-insensitive; keep canonical URLs lowercase.
  site: siteUrl.origin.toLowerCase(),
  base: basePath || '/',
  output: 'static',
  build: {
    // One HTML file with CSS inlined: no render-blocking stylesheet request.
    inlineStylesheets: 'always',
  },
  // No Markdown on this site; Shiki's inline styles would also clash with CSP.
  markdown: {
    syntaxHighlight: false,
  },
  security: {
    // Astro writes a Content-Security-Policy <meta> tag with hashes of the
    // page's own inline script and styles; anything else is blocked.
    // GitHub Pages cannot set response headers, so the meta tag is the only option.
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self'",
        "base-uri 'self'",
        "form-action 'self'",
        "object-src 'none'",
      ],
    },
  },
});
