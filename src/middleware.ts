import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // 301 Permanent redirects for old .htm pages to new clean URLs
  const redirects: Record<string, string> = {
    // Old product pages -> New product pages
    '/products.htm': '/products',
    '/grounded-spices.htm': '/products/spices',
    '/dehydrated-vegetable-powder.htm': '/products/dehydrated',
    '/dehydrated-vegetable-flakes.htm': '/products/dehydrated',
    '/dehydrated-herbal-powder.htm': '/products/dehydrated',
    '/black-cardamom.htm': '/products/spices/green-cardamom',
    '/carom-seeds.htm': '/products/spices/ajwain',
    // Add more specific product redirects as needed
  };

  // Check if current path matches any redirect
  if (redirects[pathname]) {
    return NextResponse.redirect(new URL(redirects[pathname], request.url), 301);
  }

  // Redirect non-www to www (if not already)
  const host = request.headers.get('host') || '';
  if (host.startsWith('glovantaexim.com') && !host.startsWith('www.')) {
    return NextResponse.redirect(new URL(`https://www.${host}${pathname}`, request.url), 301);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder files
     */
    '/((?!_next/static|_next/image|favicon.ico|images|.*\\.(?:svg|png|jpg|jpeg|gif|webp|avif)).*)',
  ],
};
