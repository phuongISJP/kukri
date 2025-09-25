import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';


const PROTECTED_ROUTES = [
  '/istools',
  '/dashboard',
];


const STATIC_FILE_EXTENSIONS = [
  '.svg', '.png', '.jpg', '.jpeg', '.gif', '.webp', '.ico', '.css', '.js', '.woff', '.woff2', '.ttf', '.eot'
];

export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  if (STATIC_FILE_EXTENSIONS.some((ext: string) => pathname.endsWith(ext))) {
    return NextResponse.next();
  }

  if (pathname.startsWith('/_next/') || pathname.startsWith('/api/')) {
    return NextResponse.next();
  }

  const isProtectedRoute = PROTECTED_ROUTES.some((route: string) => pathname.startsWith(route));

  if (pathname === '/') {
    return NextResponse.redirect(new URL('/istools', request.url));
  }

  if (isProtectedRoute) {
    const authStatus = checkAuthentication(request);

    if (!authStatus.isAuthenticated) {
      const signInUrl = new URL('/sign-in', request.url);
      if (pathname !== '/') {
        signInUrl.searchParams.set('returnUrl', pathname + search);
      }
      return NextResponse.redirect(signInUrl);
    }
  }

  if (pathname === '/sign-in') {
    const authStatus = checkAuthentication(request);
    if (authStatus.isAuthenticated) {
      const returnUrl = request.nextUrl.searchParams.get('returnUrl') || '/istools';
      return NextResponse.redirect(new URL(returnUrl, request.url));
    }
  }

  return NextResponse.next();
}

/**
 * Authentication status interface
 */
interface AuthStatus {
  isAuthenticated: boolean;
}

/**
 * Check authentication status based on cookies (set by client-side localStorage sync)
 * @param request NextRequest
 * @returns AuthStatus object with authentication status
 */
function checkAuthentication(request: NextRequest): AuthStatus {
  const accountId = request.cookies.get('accountId')?.value;
  const userUid = request.cookies.get('userUid')?.value;
  const secretKey = request.cookies.get('secretKey')?.value;

  return {
    isAuthenticated: !!(accountId && userUid && secretKey),
  };
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public files (public folder)
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
