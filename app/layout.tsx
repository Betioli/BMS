import type { Metadata } from "next"
import { Familjen_Grotesk } from "next/font/google"
import "./globals.css"

const familjenGrotesk = Familjen_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-familjen",
  display: "swap",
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
    <html lang="pt-BR" className={familjenGrotesk.variable}>
      <body className="bg-[#101319] text-white antialiased">
        {children}
      </body>
    </html>
  )
}
