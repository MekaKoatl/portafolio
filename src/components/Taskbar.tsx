import Image from "next/image";
import lenguajes from "@/assets/lenguajes.svg";
import { SoundIcon } from "@/components/icons";

/**
 * Barra inferior fija: selector de idioma y botón de sonido.
 * En celular se oculta la etiqueta "Lenguaje:" para que quepa.
 */
export function Taskbar() {
  return (
    <footer className="flex h-16 shrink-0 items-center justify-end gap-3 border-t border-taskbar-border bg-taskbar pr-2.5 text-lg tracking-[0.12em] text-taskbar-text sm:h-20 sm:gap-7 sm:pr-5 sm:text-3xl">
      {/* Idioma y sonido todavía sin acción: se conectan en los siguientes pasos. */}
      <button
        type="button"
        className="flex min-h-[45px] cursor-pointer items-center gap-3 sm:gap-7"
      >
        <span>
          <span className="hidden sm:inline">Lenguaje: </span>
          <span className="underline decoration-dotted underline-offset-8">
            Español
          </span>
        </span>
        <Image
          src={lenguajes}
          alt=""
          className="size-[45px] object-contain sm:size-14"
        />
      </button>
      <button
        type="button"
        aria-label="Sonido"
        className="min-h-[45px] cursor-pointer"
      >
        <SoundIcon className="h-[45px] w-16 sm:h-14 sm:w-20" />
      </button>
    </footer>
  );
}
