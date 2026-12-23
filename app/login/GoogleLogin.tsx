"use client";

import { useState, type FormEvent } from "react";
import { signIn } from "next-auth/react";

export default function GoogleLogin({ callbackUrl }: { callbackUrl: string }) {
    const [pending, setPending] = useState(false);
    const [failed, setFailed] = useState(false);

    async function login(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        if (pending) return;
        setPending(true);
        setFailed(false);
        try {
            await signIn("google", { redirectTo: callbackUrl });
        } catch {
            setFailed(true);
        } finally {
            setPending(false);
        }
    }

    return (
        <>
            {failed && <p role="alert">No se pudo conectar con Google. Inténtalo de nuevo.</p>}
            <form onSubmit={login} >
                <button
                    type="submit" disabled={pending}
                    className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-bright disabled:cursor-wait disabled:opacity-75 px-4 py-3.5 text-sm font-bold text-white transition
                                hover:bg-blue focus:outline-none focus:ring-2 focus:ring-bright focus:ring-offset-2"   
                >
                    {pending ? 'Conectando con Google…' : 'Iniciar sesión con Google'}
                </button>
            </form>
        </>
    );
}
