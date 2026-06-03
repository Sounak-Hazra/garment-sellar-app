import { NextResponse } from 'next/server';
import { verifyJwt } from './lib/verifyJwt/verifyJwt.js';

export async function middleware(request) {

  const session = request.cookies.get('session');
  const isAdmin = request.cookies.get('isadmin');
  const onlyGuestPrefixes = ["/buy", "/productPage", '/', ];
  const publicPaths = ['/login', '/signup', "/verifyOtp"]
  const adminPath = '/admin/main';
  const isPublic = publicPaths.includes(request.nextUrl.pathname) || onlyGuestPrefixes.some(path =>
    request.nextUrl.pathname.startsWith(path) || request.nextUrl.pathname.startsWith('/verifyOtp')
  );



  const onlyGestPath = onlyGuestPrefixes.some(path =>
    request.nextUrl.pathname.startsWith(path)
  )

  // console.log('isPublic:', isPublic);
  // console.log('session:', session);
  // console.log("onlyGestPath:", onlyGestPath);

  const isAdminPath = request.nextUrl.pathname.startsWith(adminPath);
  const response = NextResponse.next();


  const isOnlyGuestPath = onlyGuestPrefixes.some(path =>
    request.nextUrl.pathname.startsWith(path)
  );


  if (isAdminPath) {
    if (!isAdmin || !session) {
      return NextResponse.redirect(new URL('/admin/login', request.url));
    } else if (request.nextUrl.pathname === '/admin/login' && isAdmin && session) {
      try {
        const verifiedSession = await verifyJwt(session.value);
        const verifiedAdmin = await verifyJwt(isAdmin.value);
        const now = Math.floor(Date.now() / 1000);
        if (verifiedAdmin?.admin && verifiedSession?.id && (!verifiedSession.exp || now < verifiedSession.exp)) {
          return NextResponse.redirect(new URL('/admin/main', request.url));
        }
      } catch (err) {
        // do nothing, let them go to login
      }
    }
    else {
      try {
        const verifiedSession = await verifyJwt(session.value);
        const verifiedAdmin = await verifyJwt(isAdmin.value);
        const now = Math.floor(Date.now() / 1000);
        if (!verifiedAdmin.admin || !verifiedSession || (verifiedAdmin.exp && now > verifiedAdmin.exp) || (verifiedSession.exp && now > verifiedSession.exp)) {
          const response = NextResponse.redirect(new URL('/admin/login', request.url));
          await response.cookies.clear();
          return response;
        }

        // if (verifiedSession.exp && verifiedSession.exp < now) {
        //   const response = NextResponse.redirect(new URL('/admin/login', request.url));
        //   response.cookies.delete('session');
        //   response.cookies.delete('isadmin');
        //   return response;
        // }

        return response;
      } catch (error) {
        console.error('JWT verification error:', error);
        const response = NextResponse.redirect(new URL('/admin/login', request.url));
        await response.cookies.clear();
        return response;
      }
    }
  }

  if (!session && !isPublic) { // !This route is for user have not token and he want to visit private paths
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // if (!session && !isOnlyGuestPath) {
  //   console.log('User is not authenticated and trying to access a public path');
  //   return NextResponse.redirect(new URL('/login', request.url));
  // }


  if (session && (isPublic) && !onlyGestPath) { // !This route is for user have token and he want to visit public paths 
    console.log(session, 'trying to access public path');
    try {
      const verifiedSession = await verifyJwt(session.value);
      const now = Math.floor(Date.now() / 1000);
      if (!verifiedSession?.id || (verifiedSession.exp && now > verifiedSession.exp)) {
        const response = NextResponse.redirect(new URL('/login', request.url));
        await response.cookies.clear();
        return response;
      }

      return NextResponse.redirect(new URL('/', request.url));
      // return NextResponse.redirect(new URL('/buy?skip=0&limit=50', request.url));
    } catch (error) {
      console.error('JWT verification error:', error);
      const response = NextResponse.redirect(new URL('/login', request.url));
      await response.cookies.clear();
      return response;
    }
  }


  if (session && !isPublic) { // !This route is for user have token and he want to visit private paths
    try {
      const verifiedSession = await verifyJwt(session.value);
      const now = Math.floor(Date.now() / 1000);
      if (!verifiedSession?.id || (verifiedSession.exp && now > verifiedSession.exp)) {
        const response = NextResponse.redirect(new URL('/login', request.url));
        await response.cookies.clear();
        return response;
      }

      return response;
    } catch (error) {
      console.error('JWT verification error:', error);
      const response = NextResponse.redirect(new URL('/login', request.url));
      await response.cookies.clear();
      return response;
    }
  }


  //! Commented because now need a landing page 
  // if (request.nextUrl.pathname === '/') {
  //   return NextResponse.redirect(new URL('/buy?skip=0&limit=50', request.url));

  // }

  return response;
}

export const config = {
  matcher: [
    '/buy/:path*',
    '/',
    "/productPage/:path*",
    '/login',
    '/signup',
    '/admin/main/:path*',
    "/profile/:path*",
    "/verifyOtp/:path*",
    "/payment/:path*",
    "/orderAddress/:path*",
    "/addNewUserAddress/:path*",
  ],
};
