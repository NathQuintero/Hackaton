import type { Metadata } from "next";
import { Playfair_Display, Inter, IBM_Plex_Mono, Lato } from "next/font/google";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  weight: ["400", "500"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  weight: ["400", "500"],
  subsets: ["latin"],
  display: "swap",
});

const lato = Lato({
  variable: "--font-lato",
  weight: ["400", "700"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "CLARA — Contratos en Lenguaje Real y Abierto",
  description:
    "CLARA traduce los contratos del SECOP a lenguaje que cualquier ciudadano entiende. Hackathon Colombia 5.0 · Equipo Syntax Error.",
  keywords: ["CLARA", "SECOP", "contratos públicos", "Colombia", "veeduría ciudadana", "Hackathon Colombia 5.0"],
  authors: [{ name: "Syntax Error" }],
  openGraph: {
    title: "CLARA — Contratos en Lenguaje Real y Abierto",
    description: "Traducimos los contratos del SECOP a lenguaje ciudadano. Detectamos riesgos. Te damos herramientas para actuar.",
    type: "website",
    locale: "es_CO",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${playfair.variable} ${inter.variable} ${plexMono.variable} ${lato.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
