import type { Metadata } from "next";
import { IBM_Plex_Mono } from "next/font/google";
import "../globals.css";

/** Fuente única del sitio. Queda disponible como la clase `font-mono` de Tailwind. */
const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  weight: ["400", "500", "700"],
  subsets: ["latin"],
});

/** Título de la pestaña y descripción para buscadores. */
export const metadata: Metadata = {
  title: "Carlos Ruiz de Azua Fuentes · Diseñador UI, UX & Digital",
  description:
    "Portafolio de Carlos Ruiz de Azua Fuentes, diseñador UI, UX y digital.",
};

/**
 * Estructura común a todas las páginas: idioma, tema, fuente y fondo de estrellas.
 * El tema se fija en "dark" mientras no exista el botón para cambiarlo.
 */
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      data-theme="dark"
      className={`${plexMono.variable} antialiased`}
    >
      <body className="starfield bg-desk font-mono text-white flex min-h-dvh flex-col">
        {children}
      </body>
    </html>
  );
}
