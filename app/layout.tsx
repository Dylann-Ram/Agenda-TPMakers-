
import type { Metadata } from "next";
import { Montserrat } from "next/font/google"
import "./globals.css"
import React from "react";

const montserrat = Montserrat({
    subsets: ['latin'],
    weight: ['400', '500', '700'],
    variable: '--font-montserrat',
    display: 'swap'
})

export const metadata: Metadata = {
    title: 'Agenda Maker | Red de Liceos SOFOFA',
    description:
        'Agenda tu horario en el makerspace de tu liceo con tu correo institucional.',
}

export default function RootLayout({
    children
}: Readonly <{
    children: React.ReactNode;
}>) {
    return (
        <html lang="es" className={montserrat.variable}>
            <body className="flex min-h-dvh flex-col font-sans text-gray antialiased">
                <header className="sofofa">
                    <div className="brand-row">
                        <svg width="32" height="32" viewBox="0 0 100 100" aria-hidden="true">
                            <path fill="currentColor" d="M46 14Q50 6 54 14L89 85Q92 91 85 91H70Q68 91 66 88L50 53L34 88Q32 91 30 91H15Q8 91 11 85Z"/>
                        </svg>
                        <div className="brand-name">
                            <span>LICEOS</span>
                            <strong>SOFOFA</strong>
                            <small>Capital Humano · Red MakerSpace</small>
                        </div>
                        <span className="booking-label">Reservas en línea</span>
                    </div>
                </header>
                {children}
                <footer className="px-4 py-5 text-center text-xs text-gray/80">
                    Red de Liceos SOFOFA
                </footer>
            </body>
        </html>
    )
}