import Image, { type StaticImageData } from "next/image";

/** Props de {@link DesktopIcon}. */
type DesktopIconProps = {
  /** Ícono importado desde `src/assets/` (por ejemplo `import acerca from "@/assets/acerca.svg"`). */
  icon: StaticImageData;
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
      className="flex min-h-16 cursor-pointer items-center gap-4 border-t border-panel-text/25 p-2 text-base tracking-[0.12em] first:border-t-0 sm:w-[7.1875rem] sm:flex-col sm:gap-3.5 sm:border-t-0 sm:p-0 sm:text-[0.9375rem]"
    >
      <Image
        src={icon}
        alt=""
        className="size-11 shrink-0 object-contain sm:size-16"
      />
      {label}
    </button>
  );
}
