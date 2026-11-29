import type { Metadata } from "next"
import localFont from "next/font/local"
import "./globals.css"

// Familjen Grotesk — local variable font
const familjenGrotesk = localFont({
  src: "../public/fonts/FamiljenGrotesk-Variable.woff2",
  variable: "--font-familjen",
  display: "swap",
  weight: "400 700",
})

// Chillax — Fontshare variable
const chillax = localFont({
  src: "../public/fonts/Chillax-Variable.woff2",
  variable: "--font-chillax",
  display: "swap",
  weight: "200 700",
})

// Bespoke Stencil — Fontshare variable
const bespokeStencil = localFont({
  src: "../public/fonts/BespokeStencil-Variable.woff2",
  variable: "--font-bespoke",
  display: "swap",
  weight: "300 800",
})

export const metadata: Metadata = {
  title: "BMS — Gestor de Tráfego em Jaboticabal, SP",
  description:
    "Gestor de tráfego pago especializado em negócios locais. Google Ads, Instagram Ads e criação de sites em Jaboticabal e região.",
  keywords: [
    "gestor de tráfego Jaboticabal",
    "Google Ads Jaboticabal",
    "agência de marketing digital Jaboticabal",
    "tráfego pago Jaboticabal SP",
    "criar site Jaboticabal",
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="pt-BR"
      className={`${familjenGrotesk.variable} ${chillax.variable} ${bespokeStencil.variable}`}
    >
      <body className="bg-[#101319] text-white antialiased">
        {children}
      </body>
    </html>
  )
}
