import { config, fields, singleton } from "@keystatic/core";

/**
 * Configuración de Keystatic: qué contenido se edita desde el panel (/keystatic)
 * y en qué archivos del repo se guarda.
 * Modo "local": el panel guarda directo en tu carpeta; solo funciona con `npm run dev`.
 */
export default config({
  storage: { kind: "local" },
  singletons: {
    /** Datos del encabezado de la página de inicio. */
    perfil: singleton({
      label: "Perfil",
      path: "src/content/perfil",
      format: { data: "json" },
      schema: {
        nombre: fields.text({ label: "Nombre" }),
        tituloEs: fields.text({ label: "Título (español)" }),
        tituloEn: fields.text({ label: "Título (inglés)" }),
      },
    }),
  },
});
