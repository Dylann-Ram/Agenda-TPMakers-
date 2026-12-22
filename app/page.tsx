import { LICEOS } from "@/config/liceos";
import Image from "next/image";
import { redirect } from "next/navigation";
import { auth, signOut } from "@/auth";
import { getLiceoPorDominio } from "@/lib/liceo";

export const instant = false;

interface HomePageProps {
    searchParams: Promise<{
        origen?: string;
    }>
}

type CasoAgenda = 
    | 'seleccion_profesor'
    | 'con_agenda'
    | 'sin_agenda'
    | 'fuera_de_red'
    | 'correo_no_verificado'

export default async function HomePage({ searchParams }: HomePageProps) {
    const session = await auth();

    if (!session?.user) {
        redirect('/login');
    }

    const params = await searchParams;
    const origen = params.origen === 'qr' ? 'qr' : 'directo';
    const { name, email, dominioLiceo, rol, emailVerificado } = session.user;
    const liceo = emailVerificado ? getLiceoPorDominio(dominioLiceo) : null;

    let caso: CasoAgenda;
    if (emailVerificado && rol === 'profesor') {
        caso = 'seleccion_profesor';
    } else if (!liceo) {
        caso = 'fuera_de_red';
    } else if (!liceo.agendaUrl) {
        caso = 'sin_agenda';
    } else {
        caso = 'con_agenda';
    }

    console.info(
        JSON.stringify({
            evento: 'agenda_resultado',
            origen,
            dominio: caso === 'seleccion_profesor' ? dominioLiceo : liceo?.dominio ?? 'externo',
            caso,
        })
    );

    async function handleSignOut() {
        'use server';
        await signOut({ redirectTo: '/login' });
    }

    const primerNombre = name?.trim().split(/\s+/)[0] || 'estudiante';

    function enlaceAgenda(agendaUrl: string) {
        const url = new URL(agendaUrl);
        if (email) url.searchParams.set('correo', email);
        if (name) url.searchParams.set('nombre', name);
        return url.toString();
    }
    return (
        <main className="flex min-h-screen flex-col justify-between bg-white text-gray">
            <header className="w-full bg-white shadow-xl px-5 py-10">
                <div className="flex items-center justify-between">
                    <Image
                        src="/logos/TPMakers.webp"
                        alt="SOFOFA Makerspace"
                        width={150}
                        height={40}
                        className="w-50 absolute"
                    />
                </div>
            </header>

            <div className="flex flex-1 items-center justify-center px-4 py-10">
                <section className="w-full max-w-sm rounded-2xl border border-gray/15 bg-white p-6 text-center shadow-sm">
                    {caso === 'seleccion_profesor' && (
                        <div>
                            <p className="text-xs font-bold uppercase tracking-wider text-blue">Profesor</p>
                            <h1 className="mt-2 text-2xl font-bold">Elige un liceo</h1>
                            <p className="mt-2 text-sm">Selecciona dónde quieres reservar una hora en el MakerSpace.</p>
                            <ul className="mt-5 space-y-2 text-left">
                                {LICEOS.map(({ dominio, nombreCorto, agendaUrl }) => agendaUrl && (
                                    <li key={dominio}>
                                        <a
                                            href={enlaceAgenda(agendaUrl)}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="block rounded-xl border border-blue/20 px-4 py-3 text-sm font-bold text-blue hover:bg-blue hover:text-white focus-visible:outline-2"
                                        >
                                            {nombreCorto}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                    {caso === 'con_agenda' && liceo && liceo.agendaUrl && (
                        <div className="space-y-10 flex flex-col">
                            {rol !== 'admin' && (
                                <div className="mx-auto flex min-h-20 items-center justify-center py-2">
                                    <Image 
                                        src={liceo.logo}
                                        alt={`Logo ${liceo.nombreCorto}`}
                                        width={140}
                                        height={120}
                                        className="max-h-20 w-auto min-w-[100px] object-contain"
                                        loading="eager"
                                    />
                                </div>
                            )}

                            <div>
                                {rol === 'admin' ? (
                                    <p className="text-lg font-bold text-blue">MakerSpace de los liceos SOFOFA</p>
                                ) : (
                                    <p className="text-xs font-bold uppercase tracking-wider text-blue">
                                        {liceo.nombreCorto}
                                    </p>
                                )}
                                <h1 className="mt-2 text-2xl font-bold text-gray">
                                    ¡Hola, {primerNombre}!
                                </h1>
                                <div className="mt-3 mx-auto h-0.5 w-10 bg-bright"/>
                                <p className="mt-3 text-sm leading-relaxed text-gray/80">
                                    {rol === 'admin' ? 'Admin' : rol === 'encargado' ? ('Encargado de ' + liceo.dominio.slice(5, 8).toUpperCase()) : 'Reserva tu horario en el makerspace'}
                                </p>
                            </div>

                            <a 
                                href={enlaceAgenda(liceo.agendaUrl)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block w-full rounded-xl bg-bright px-4 py-3.5 font-bold text-white 
                                        transition hover:bg-blue focus:outline-none focus:ring-2 focus:ring-bright focus:ring-offset-2" 
                            >
                                Agendar con el Maker
                            </a>
                        </div>
                    )}

                    {caso === 'sin_agenda' && liceo && (
                        <div className="space-y-3">
                            <p className="text-xs font-bold uppercase tracking-wider text-blue">
                                {liceo.nombreCorto}
                            </p>
                            <h1 className="text-xl font-bold text-gray">
                                Agenda no disponible
                            </h1>
                            <div className="mx-auto h-0.5 w-10 bg-bright"/>
                            <p className="pt-1 text-sm leading-relaxed text-gray/80">
                                Tu liceo todavía no tiene agenda de makerspace disponible.
                            </p>
                        </div>
                    )}

                    {caso === 'fuera_de_red' && (
                        <div className="space-y-3">
                            <h1 className="text-xl font-bold text-gray">
                                Cuenta no reconocida
                            </h1>
                            <div className="mx-auto h-0.5 w-10 bg-bright"/>
                            <p className="pt-1 text-sm leading-relaxed text-gray/80">
                                Esta cuenta no pertenece a un liceo de la Red. Entra con tu correo institucional.
                            </p>
                        </div>
                    )}

                    <form 
                        action={handleSignOut}
                        className="mt-6 border-t border-gray/15 pt-5"
                    >
                        <button
                            type="submit"
                            className="w-full cursor-pointer rounded-xl border border-gray/30 bg-white 
                                px-4 py-3 text-sm font-medium text-gray transition hover:border-blue hover:text-blue"
                        >
                            {caso === 'fuera_de_red' ? 'Cambiar cuenta' : 'Cerrar sesión'}
                        </button>
                    </form>
                </section>
            </div>

            <footer className="px-4 py-4 text-center text-xs text-gray/60">
                Red de Liceos SOFOFA
            </footer>
        </main>
    );
}