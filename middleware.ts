import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // Create response
  const response = NextResponse.next();

  const pathname = request.nextUrl.pathname;
  const isEmbedRoute = pathname === '/embed' || pathname.startsWith('/embed/');

  // Next.js's dev server compiles with eval-based source maps and React Refresh,
  // so 'unsafe-eval' is required for HMR to work locally. Production ships no
  // eval'd code, and allowing it there would defeat much of the point of having
  // a CSP — so it is scoped to development only.
  const isDev = process.env.NODE_ENV !== 'production';
  const scriptSrc = [
    "script-src 'self' 'unsafe-inline'",
    isDev ? "'unsafe-eval'" : '',
    isEmbedRoute
      ? ''
      : 'https://www.googletagmanager.com https://www.google-analytics.com https://www.google.com',
  ]
    .filter(Boolean)
    .join(' ');

  // Security headers that apply to all requests (mobile and desktop).
  //
  // This middleware is the source of truth for security headers on HTML routes.
  // Embed cards (`/embed/*`) are intentionally iframe-embeddable (`frame-ancestors *`,
  // no `X-Frame-Options: DENY`, and `X-Robots-Tag: noindex, follow`), while every
  // non-embed route enforces strict `X-Frame-Options: DENY` and `frame-ancestors 'none'`.
  const headers: Record<string, string> = {
    // Prevent MIME type sniffing
    'X-Content-Type-Options': 'nosniff',

    // Enable XSS protection in older browsers
    'X-XSS-Protection': '1; mode=block',

    // Control referrer information
    'Referrer-Policy': 'strict-origin-when-cross-origin',

    // Permissions Policy (formerly Feature Policy)
    // 'interest-cohort=()' opted out of FLoC, which Google abandoned in 2022 and
    // no browser implements; the directive is now a no-op that some browsers warn
    // about. Its successor is the Topics API, opted out of via 'browsing-topics'.
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=(self), browsing-topics=()',

    // Content Security Policy
    'Content-Security-Policy': [
      "default-src 'self'",
      scriptSrc,
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      isEmbedRoute
        ? "img-src 'self' data: https: blob:"
        : "img-src 'self' data: https: blob: https://www.google-analytics.com https://www.googletagmanager.com",
      "font-src 'self' https://fonts.gstatic.com",
      isEmbedRoute
        ? "connect-src 'self'"
        : "connect-src 'self' https://api.open-meteo.com https://statsapi.mlb.com https://site.api.espn.com https://www.google-analytics.com https://region1.google-analytics.com https://www.google.com https://*.google-analytics.com",
      "frame-src 'none'",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      isEmbedRoute ? 'frame-ancestors *' : "frame-ancestors 'none'",
      'upgrade-insecure-requests',
    ].join('; '),
  };

  if (isEmbedRoute) {
    headers['X-Robots-Tag'] = 'noindex, follow';
  } else {
    // Prevent clickjacking attacks on all non-embed routes
    headers['X-Frame-Options'] = 'DENY';
  }

  // Apply all security headers
  Object.entries(headers).forEach(([key, value]) => {
    response.headers.set(key, value);
  });

  // Add HSTS for production only
  if (process.env.NODE_ENV === 'production') {
    response.headers.set(
      'Strict-Transport-Security',
      'max-age=31536000; includeSubDomains; preload'
    );
  }

  return response;
}

// Configure which paths the middleware runs on
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - llms.txt / llms-full.txt (machine-readable AEO directories)
     * - public files
     */
    '/((?!api|_next/static|_next/image|favicon.ico|llms\\.txt|llms-full\\.txt|logo|manifest|robots|sitemap|sw).*)',
  ],
};