import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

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
  const [hostnameRaw, port] = hostHeader.split(':');
  const hostname = hostnameRaw.toLowerCase();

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

    const rewriteUrl = request.nextUrl.clone();
    rewriteUrl.pathname = `/digital${pathname === '/' ? '' : pathname}`;
    return NextResponse.rewrite(rewriteUrl);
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
