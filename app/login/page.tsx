
import { signIn } from "@/auth";
import Image from "next/image";

export const instant = false;

interface LoginPageProps {
    searchParams: Promise<{
        callbackUrl?: string,
        error?: string
    }>
}

export default async function LoginPage({ searchParams }: LoginPageProps) {
    const params = await searchParams;
    const callbackUrl = params.callbackUrl || '/';
    const hasError = Boolean(params.error);

    async function handleGoogleSignIn() {
        'use server';
        await signIn('google', { redirectTo: callbackUrl })
    }

    return (
        <main className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-white text-gray">
            <header className="w-full bg-white shadow-xl px-5 py-10">
                <div className="flex items-center justify-between">
                    <Image
                        src="/logos/TPMakers.webp"
                        alt="SOFOFA Makerspace"
                        width={150}
                        height={40}
                        className="h-auto w-auto absolute"
                    />
                </div>
            </header>

            <div className="relative z-10 flex flex-1 items-center justify-center px-4 py-10">
                <section className="w-full max-w-sm rounded-2xl border border-gray/15 bg-white p-6 shadow-sm">
                    <div className="mb-6 text-center">
                        <h1 className="text-2xl font-bold tracking-tight text-gray">
                            Agenda <span className="text-bright">Maker</span>
                        </h1>
                        <div className="mx-auto mt-3 h-0.5 w-12 bg-bright"/>
                        <p className="mt-4 text-sm leading-relaxed text-gray/80">
                            Inicia sesión con tu correo institucional para agendar con el maker de tu liceo
                        </p>
                    </div>

                    {hasError && (
                        <div
                            role="alert"
                            className="mb-5 rounded-xl border border-blue/30 bg-bright/5 p-3.5 text-sm text-gray"
                        >
                            Ocurrió un problema al iniciar sesión con Google. Por favor, inténtalo nuevamente.
                        </div>
                    )}

                    <form action={handleGoogleSignIn}>
                        <button
                            type="submit"
                            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#474756] px-4 py-3.5 text-sm font-bold text-white transition
                                        hover:bg-blue focus:outline-none focus:ring-2 focus:ring-bright focus:ring-offset-2"   
                        >
                            Iniciar sesión con Google
                        </button>
                    </form>

                    <p className="mt-6 text-center text-xs leading-relaxed text-gray">
                        Usamos tu correo institucional solo para identificar tu liceo y tu
                        nombre para saludarte. No guardamos datos personales en bases de
                        datos ni registros.{" "}
                        <a href="#">
                            Política de privacidad
                        </a>
                        .
                    </p>
                </section>
            </div>

            <footer className="px-4 py-4 text-center text-xs text-gray/60">
                Red de Liceos SOFOFA 
            </footer>
        </main>
    )
}