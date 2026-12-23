import type { ReactNode } from "react";

/** Props de {@link Window}. */
type WindowProps = {
  /** Texto de la barra de título (se muestra tal cual, por ejemplo "INICIO"). */
  title: string;
  /** Contenido del panel interior. */
  children: ReactNode;
};

/**
 * Ventana estilo sistema operativo: barra de título con botón X
 * y un panel interior con borde. Los colores salen del tema activo.
 */
export function Window({ title, children }: WindowProps) {
  return (
    <section className="w-full max-w-[43.75rem] border border-frame-border bg-frame px-2 pb-2 text-left sm:px-2.5 sm:pb-2.5">
      <div className="flex h-[45px] items-center justify-between text-frame-text sm:h-9">
        <h2 className="text-base tracking-[0.08em] sm:text-lg">{title}</h2>
        {/* Sin acción todavía: falta definir qué hace la X en cada ventana. */}
        <button
          type="button"
          aria-label="Cerrar"
          className="h-full w-[45px] cursor-pointer text-right text-3xl leading-none font-light"
        >
          X
        </button>
      </div>
      <div className="border border-panel-border bg-panel text-panel-text">
        {children}
      </div>
    </section>
  );
}
