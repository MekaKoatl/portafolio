import type { ReactNode } from "react";

/** Props de {@link DesktopIcon}. */
type DesktopIconProps = {
  /** Ícono SVG; recibe su tamaño de este componente. */
  icon: ReactNode;
  /** Nombre de la sección. */
  label: string;
};

/**
 * Acceso a una sección dentro de una ventana.
 * En celular es una fila de lista (ícono + nombre, separadas por una línea);
 * desde 640 px es un ícono de escritorio con el nombre debajo.
 */
export function DesktopIcon({ icon, label }: DesktopIconProps) {
  return (
    <button
      type="button"
      className="flex min-h-16 cursor-pointer items-center gap-4 border-t border-panel-text/25 p-2 text-base tracking-[0.12em] first:border-t-0 sm:w-[115px] sm:flex-col sm:gap-3.5 sm:border-t-0 sm:p-0 sm:text-[15px]"
    >
      <span className="size-11 shrink-0 sm:size-16 [&>svg]:size-full">
        {icon}
      </span>
      {label}
    </button>
  );
}