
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
            <body className="min-h-screen bg-white font-sans text-gray antialiased">
                {children}
            </body>
        </html>
    )
}