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

const rolesRbl = new Map<string, 'admin' | 'encargado'>([
    ['isaavedra@corporacionsofofa.cl', 'encargado'],
    ['dramirez@corporacionsofofa.cl', 'admin'],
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
                token.emailVerificado = Boolean(profile.email_verified);
                token.name = profile.name ?? null;
                token.email = profile.email ?? null;

                delete token.picture;
            }
            return token;
        },

        async session({ session, token }) {
            const rolRbl = token.emailVerificado === true
                    ? rolesRbl.get(token.email?.trim().toLowerCase() ?? '')
                    : undefined;
            const dominio = (token.dominio as string | null) ?? null;

            session.user = {
                ...session.user,
                name: (token.name as string | null) ?? null,
                email: (token.email as string) ?? '',
                dominio,
                dominioLiceo: rolRbl ? 'liceorbl.cl' : dominio,
                rol: rolRbl ?? (token.emailVerificado === true && dominio === 'liceosofofa.cl' ? 'profesor' : 'usuario'),
                emailVerificado: Boolean(token.emailVerificado),
            };
            return session;
        }
    }
});