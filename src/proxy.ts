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
    hostname === 'digital.honestsol.netlify.app' ||
    hostname === 'digital-honestsol.netlify.app' ||
    hostname === 'digital.honestsol.com' ||
    hostname.startsWith('digital.');

  if (isDigitalHost) {
    // Keep URLs on digital.* clean (e.g., digital.honestsol.netlify.app/ instead of /digital)
    if (pathname === '/digital' || pathname.startsWith('/digital/')) {
      const cleanPath = pathname.slice('/digital'.length) || '/';
      return NextResponse.redirect(new URL(`${cleanPath}${search}`, request.url));
    }

    const rewriteUrl = request.nextUrl.clone();
    rewriteUrl.pathname = `/digital${pathname === '/' ? '' : pathname}`;
    return NextResponse.rewrite(rewriteUrl);
  }

  // On the main host, redirect /digital/* requests to the digital site
  if (pathname === '/digital' || pathname.startsWith('/digital/')) {
    const cleanPath = pathname.slice('/digital'.length) || '/';
    if (
      hostname.endsWith('honestsol.com') ||
      (hostname.endsWith('netlify.app') && !isDigitalHost)
    ) {
      return NextResponse.redirect(
        `https://digital.honestsol.netlify.app${cleanPath}${search}`,
        308
      );
    }
    if (hostname === 'localhost' || hostname === '127.0.0.1') {
      const portSuffix = port ? `:${port}` : '';
      return NextResponse.redirect(
        `http://digital.localhost${portSuffix}${cleanPath}${search}`,
        307
      );
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon\\.ico|icon\\.png|apple-icon\\.png|logo/|images/|brochures/|.*\\..*$).*)',
  ],
};
