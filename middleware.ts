
import { NextResponse } from "next/server";
import { auth } from "./auth";

export default auth((req) => {
    const { nextUrl } = req;
    const isLoggedIn = Boolean(req.auth);

    const isLoginPage = nextUrl.pathname === '/login'
    const isPublicApi = nextUrl.pathname.startsWith('/api/auth') || nextUrl.pathname === '/api/health';

    if (isPublicApi) 
        return NextResponse.next();

    if (isLoginPage && isLoggedIn)
        return NextResponse.redirect(new URL('/', nextUrl))

    if (!isLoginPage && !isLoggedIn){
        const loginUrl = new URL('/login', nextUrl)
        const destino = `${nextUrl.pathname}${nextUrl.search}`
        if (destino !== '/')
            loginUrl.searchParams.set('callbackUrl', destino);

        return NextResponse.redirect(loginUrl);
    }

    return NextResponse.next();
})

export const config = {
    matcher: ['/((?!_next/static|_next/image|favicon.ico|logos|.*\\.(?:svg|png|jpg|jpeg|webp)$).*)']
}
