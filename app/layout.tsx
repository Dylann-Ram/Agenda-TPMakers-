
import type { Metadata } from "next";
import { Montserrat } from "next/font/google"
import "./globals.css"
import React from "react";

const montserrat = Montserrat({
    subsets: ['latin'],
    weight: ['400', '500', '600', '700'],
    variable: '--font-montserrat',
    display: 'swap'
})

export const metadata: Metadata = {
    title: 'Agenda Maker | Red de Liceos SOFOFA',
    description:
        'Agenda tu horario en el makerspace de tu liceo con tu correo institucional.',
}

function SofofaMark({ size }: { size: number }) {
    return (
        <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true" className="shrink-0">
            <path fill="currentColor" d="M46.2 13.5C47.8 10.1 52.2 10.1 53.8 13.5L88.5 85.2C89.8 87.9 87.8 91 84.8 91H70.4C68.7 91 67.2 90 66.5 88.5L50 53.2L33.5 88.5C32.8 90 31.3 91 29.6 91H15.2C12.2 91 10.2 87.9 11.5 85.2L46.2 13.5Z"/>
        </svg>
    )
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
                        <SofofaMark size={30} />
                        <div className="brand-name">
                            <span>LICEOS</span>
                            <strong>SOFOFA</strong>
                            <small>Capital Humano · Red MakerSpace</small>
                        </div>
                        <span className="booking-label">Reservas en línea</span>
                    </div>
                </header>
                {children}
                <footer className="sofofa-footer">
                    <div className="footer-inner">
                        <div className="footer-brand">
                            <SofofaMark size={15} />
                            <span>Liceos SOFOFA · Capital Humano</span>
                        </div>
                        <span>Sistema de Reservas MakerSpace</span>
                    </div>
                </footer>
            </body>
        </html>
    )
}