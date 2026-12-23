import { notFound } from "next/navigation";
import KeystaticApp from "./keystatic";

/**
 * Layout raíz propio del panel: no hereda los estilos del sitio.
 * Solo existe con `npm run dev` mientras el panel esté en modo local.
 */
export default function KeystaticLayout() {
  if (process.env.NODE_ENV !== "development") notFound();

  return (
    <html lang="es">
      <body>
        <KeystaticApp />
      </body>
    </html>
  );
}
