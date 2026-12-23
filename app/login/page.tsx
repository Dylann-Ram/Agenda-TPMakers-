
import GoogleLogin from "./GoogleLogin";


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

    return (
        <main className="flex flex-1 flex-col">

            <div className="relative z-10 flex flex-1 items-center justify-center px-4 py-10">
                <section className="agenda-card shadow-xl">
                    <div className="mb-6 text-center">
                        <div className="mb-5 overflow-clip">
                            <svg
                                role="img"
                                aria-label="SOFOFA Makerspace"
                                viewBox="0 0 256 237"
                                className="mx-auto h-auto w-36 scale-[2] sm:scale-[2.5]"
                            >
                                <g stroke="#222" strokeWidth=".85" strokeLinejoin="round">
                                    <path fill="#aaa" d="M53 116 89 95v8l7-4 5 2v28l-12 7-4-2-6 4-5-3v-7l-5 3-16-9Z"/>
                                    <path fill="#ddd" d="m53 116 36-21-2 3-17 10 4 3 22-12 5 2-22 13-10-5-13 9Z"/>
                                    <path fill="#999" fillRule="evenodd" d="m79 114 22-13v28l-8 5v-10c5-8 0-12-4-6-2 3-2 6 0 8v10l-10 5Z"/>
                                    <path fill="#555" d="M89 126c-4-4 1-13 5-11 2 1 1 6-1 9v6Z"/>
                                    <path fill="white" d="m53 116 16-9v9l10-6v31l-5-3v-10l-5-3v9l-16-9Z"/>
                                    <path fill="#ccc" d="m69 107 20-12v9l-20 12ZM79 110l20-12 2 3-22 13Z"/>
                                </g>
                                <g fill="#111" fontWeight="700">
                                    <text x="106" y="113" fontSize="13" letterSpacing=".5">SOFOFA</text>
                                    <text x="106" y="129" fontSize="15" textLength="96" lengthAdjust="spacingAndGlyphs">Makerspace</text>
                                </g>
                            </svg>
                        </div>
                        <h1 className="text-2xl font-bold tracking-tight text-gray">
                            Agenda <span className="text-bright">Maker</span>
                        </h1>
                        <div className="mx-auto mt-3 h-0.5 w-12 bg-bright"/>
                        <p className="mt-4 text-sm leading-relaxed text-gray/80">
                            Usa tu correo institucional para reservar una hora en el MakerSpace de tu liceo.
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

                    <GoogleLogin callbackUrl={callbackUrl} />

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
        </main>
    )
}
