import NextAuth, { DefaultSession } from "next-auth";
import Google from "next-auth/providers/google";

declare module 'next-auth' {
    interface Session {
        user: {
            dominio: string | null;
            emailVerificado: boolean;
            rol: 'admin' | 'encargado' | 'profesor' | 'usuario';
            dominioLiceo: string | null;
        } & Pick<NonNullable<DefaultSession['user']>, 'name' | 'email'>;
    }
}

const asignaciones = new Map<string, { rol: 'admin' | 'encargado'; dominioLiceo: string }>([
    ['dramirez@corporacionsofofa.cl', { rol: 'encargado', dominioLiceo: 'liceorbl.cl' }],
    ['isaavedra@corporacionsofofa.cl', { rol: 'encargado', dominioLiceo: 'liceoaer.cl' }],
    ['contacto@liceosofofa.cl', { rol: 'admin', dominioLiceo: 'liceorbl.cl' }],
]);

function extraerDominio(email?: string | null): string | null {
    if (!email) return null;
    const limpio = email.trim().toLowerCase();
    const arroba = limpio.lastIndexOf('@');
    if (arroba === -1) return null;

    return limpio.slice(arroba + 1) || null;
}

export const { handlers, auth, signIn, signOut } = NextAuth({
    providers: [
        Google({
            authorization: {
                params: {
                    scope: 'openid email profile',
                    prompt: 'select_account'
                }
            }
        })
    ],

    session: {
        strategy: 'jwt',
        maxAge: 8 * 60 * 60
    },

    pages: {
        signIn: '/login'
    },

    callbacks: {
        async jwt({ token, profile }) {
            if (profile) {
                token.dominio = extraerDominio(profile.email);
                token.emailVerificado = profile.email_verified === true;
                token.name = profile.name ?? null;
                token.email = profile.email ?? null;

                delete token.picture;
            }
            return token;
        },

        async session({ session, token }) {
            const asignacion = token.emailVerificado === true
                    ? asignaciones.get(token.email?.trim().toLowerCase() ?? '')
                    : undefined;
            const dominio = (token.dominio as string | null) ?? null;

            session.user = {
                ...session.user,
                name: (token.name as string | null) ?? null,
                email: (token.email as string) ?? '',
                dominio,
                dominioLiceo: asignacion?.dominioLiceo ?? dominio,
                rol: asignacion?.rol ?? (token.emailVerificado === true && dominio === 'liceosofofa.cl' ? 'profesor' : 'usuario'),
                emailVerificado: Boolean(token.emailVerificado),
            };
            return session;
        }
    }
});