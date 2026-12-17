
import { NextResponse } from "next/server";
import { auth } from "./auth";

/**
 * Ninguna respuesta que pase por acá puede quedar en la caché de CloudFront.
 *
 * Auth.js reemite la cookie de sesión en cada respuesta a un usuario con
 * sesión, incluidos los redirects que arma este proxy, y Next no les pone
 * `Cache-Control` a esos redirects. En Amplify, si CloudFront guardara una de
 * esas respuestas, se la entregaría con el `Set-Cookie` incluido al siguiente
 * visitante, que quedaría con la sesión de otra persona.
 */
function noStore<T extends NextResponse>(response: T): T {
    response.headers.set('Cache-Control', 'private, no-store');
    return response;
}

export default auth((req) => {
    const { nextUrl } = req;
    const isLoggedIn = Boolean(req.auth);

    const isLoginPage = nextUrl.pathname === '/login'
    const isPublicApi = nextUrl.pathname.startsWith('/api/auth') || nextUrl.pathname === '/api/health';

    if (isPublicApi) 
        return noStore(NextResponse.next());

    if (isLoginPage && isLoggedIn)
        return noStore(NextResponse.redirect(new URL('/', nextUrl)))

    if (!isLoginPage && !isLoggedIn){
        const loginUrl = new URL('/login', nextUrl)
        const destino = `${nextUrl.pathname}${nextUrl.search}`
        if (destino !== '/')
            loginUrl.searchParams.set('callbackUrl', destino);

        return noStore(NextResponse.redirect(loginUrl));
    }

    return noStore(NextResponse.next());
})

export const config = {
    matcher: ['/((?!_next/static|_next/image|favicon.ico|logos|.*\\.(?:svg|png|jpg|jpeg|webp)$).*)']
}
