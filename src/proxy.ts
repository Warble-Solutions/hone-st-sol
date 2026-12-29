import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { MAIN_HOME_PATH, MAIN_SITE_ORIGIN } from '@/lib/site-config';

// Pages that exist only on the main site. On a digital.* host they are sent to the
// main site instead of being rewritten to a /digital/* page that does not exist.
const MAIN_ONLY_SECTIONS = new Set([
  'about',
  'bhagavad-gita',
  'blogs',
  'brochure',
  'business-consulting',
  'cancellation-and-returns-policy',
  'corporate-training',
  'gallery',
  'our-books',
  'privacy-policy',
  'programs',
  'terms-and-conditions',
  'testimonials',
  'training-center',
]);

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  // Never rewrite static assets, Next.js internals, API routes, icons, or metadata files
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.startsWith('/images/') ||
    pathname.startsWith('/logo/') ||
    pathname.startsWith('/brochures/') ||
    pathname === '/icon.png' ||
    pathname === '/apple-icon.png' ||
    pathname === '/favicon.ico' ||
    pathname === '/robots.txt' ||
    pathname === '/sitemap.xml'
  ) {
    return NextResponse.next();
  }

  const hostHeader = request.headers.get('host') || '';
  const hostname = hostHeader.split(':')[0].toLowerCase();

  const isDigitalHost =
    hostname === 'digital.honestsol.com' ||
    hostname === 'digital-honestsol.netlify.app' ||
    hostname.startsWith('digital.');

  if (isDigitalHost) {
    // Keep URLs on digital.* clean (e.g., digital.honestsol.com/ instead of /digital)
    if (pathname === '/digital' || pathname.startsWith('/digital/')) {
      const cleanPath = pathname.slice('/digital'.length) || '/';
      return NextResponse.redirect(new URL(`${cleanPath}${search}`, request.url));
    }

    if (pathname === MAIN_HOME_PATH || MAIN_ONLY_SECTIONS.has(pathname.split('/')[1])) {
      const mainPath = pathname === MAIN_HOME_PATH ? '/' : pathname;
      if (hostname === 'digital.localhost') {
        // Next.js shortens a redirect to its own localhost origin to a relative path,
        // which would loop here, so local development serves the main page in place.
        return NextResponse.rewrite(new URL(`${mainPath}${search}`, request.url));
      }
      return NextResponse.redirect(`${MAIN_SITE_ORIGIN}${mainPath}${search}`);
    }

    const rewriteUrl = request.nextUrl.clone();
    rewriteUrl.pathname = `/digital${pathname === '/' ? '' : pathname}`;
    return NextResponse.rewrite(rewriteUrl);
  }

  if (pathname === MAIN_HOME_PATH) {
    return NextResponse.redirect(new URL(`/${search}`, request.url));
  }

  // Only redirect /digital/* away from the main host when NEXT_PUBLIC_DIGITAL_SITE_URL is explicitly configured
  const externalDigitalOrigin = process.env.NEXT_PUBLIC_DIGITAL_SITE_URL?.replace(/\/+$/, '');
  if (externalDigitalOrigin && (pathname === '/digital' || pathname.startsWith('/digital/'))) {
    const cleanPath = pathname.slice('/digital'.length) || '/';
    return NextResponse.redirect(`${externalDigitalOrigin}${cleanPath}${search}`, 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon\\.ico|icon\\.png|apple-icon\\.png|logo/|images/|brochures/|.*\\..*$).*)',
  ],
};
