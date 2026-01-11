import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Auth protection middleware
export function middleware(request: NextRequest) {
  // Protected routes that require authentication
  const protectedRoutes = ['/dashboard', '/upload-rx', '/cart'];
  
  const path = request.nextUrl.pathname;
  const isProtectedRoute = protectedRoutes.some(route => path.startsWith(route));
  
  // Check authentication (to be implemented)
  // const token = request.cookies.get('auth-token');
  
  if (isProtectedRoute) {
    // Redirect to login if not authenticated
    // if (!token) {
    //   return NextResponse.redirect(new URL('/login', request.url));
    // }
  }
  
  return NextResponse.next();
}

export const config = {
  matcher: [
    '/dashboard/:path*',
    '/upload-rx/:path*',
    '/cart/:path*',
  ],
};
