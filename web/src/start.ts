import { createMiddleware, createStart } from "@tanstack/react-start";

import { DEFAULT_SITE_URL } from "@/lib/site-url";

/**
 * HTML belgeleri her istekte Supabase verisinden render ediliyor. Etkinlikler
 * günde birkaç kez değiştiği için belge CDN'de tutulur ve arka planda
 * tazelenir; ziyaretçi beklemeden önbellekten yanıt alır. Feed yanıtları kendi
 * `Cache-Control` değerini verdiği için yalnızca `text/html` hedeflenir.
 */
const DOCUMENT_CACHE_CONTROL = "public, max-age=0, s-maxage=300, stale-while-revalidate=86400";

/**
 * Baseline security headers (parity with the Next.js template's `headers()`).
 * Extend or replace when you add CSP / auth middleware.
 */
const securityHeadersMiddleware = createMiddleware().server(async ({ next }) => {
  const result = await next();

  result.response.headers.set("X-Frame-Options", "DENY");
  result.response.headers.set("X-Content-Type-Options", "nosniff");
  result.response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  result.response.headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");

  const contentType = result.response.headers.get("Content-Type") ?? "";
  if (result.response.status === 200 && contentType.includes("text/html")) {
    result.response.headers.set("Cache-Control", DOCUMENT_CACHE_CONTROL);
  }

  return result;
});

/** The project's old Vercel address. It moves to the real domain for good, so its subscribers share one cache. */
const LEGACY_HOST = "takvim-abonelik.vercel.app";

const legacyHostRedirectMiddleware = createMiddleware().server(async ({ request, next }) => {
  const url = new URL(request.url);
  if (url.hostname !== LEGACY_HOST) return next();

  return new Response(null, {
    status: 308,
    headers: {
      Location: `${DEFAULT_SITE_URL}${url.pathname}${url.search}`,
      "Vercel-CDN-Cache-Control": "max-age=31536000",
    },
  });
});

export const startInstance = createStart(() => ({
  requestMiddleware: [legacyHostRedirectMiddleware, securityHeadersMiddleware],
}));
