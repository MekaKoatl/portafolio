import { DesktopIcon } from "@/components/DesktopIcon";
import { FolderIcon, InfoIcon, LensIcon, MailIcon } from "@/components/icons";
import { Taskbar } from "@/components/Taskbar";
import { Window } from "@/components/Window";

/** Pantalla de inicio: nombre, título, ventana INICIO con las secciones y barra inferior. */
export default function Home() {
  return (
    <>
      {/* Botón de tema (sol/luna): por ahora sin acción. */}
      <button
        type="button"
        aria-label="Cambiar tema"
        className="fixed top-0 left-0 size-60 -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full border border-orb-border bg-orb sm:size-[clamp(360px,42vw,600px)]"
      />

      <main className="flex flex-1 flex-col items-center justify-center px-4 pt-36 pb-8 text-center sm:pt-8">
        <h1 className="text-[26px] font-bold tracking-[0.02em] text-balance sm:text-[40px]">
          Carlos Ruiz de Azua Fuentes
        </h1>
        <p className="mt-2 mb-5 text-lg font-bold sm:text-3xl">
          Diseñador UI, UX &amp; Digital
        </p>

        <Window title="INICIO">
          <nav className="flex flex-col p-2 sm:min-h-[356px] sm:flex-row sm:items-center sm:justify-center sm:gap-10">
            <DesktopIcon icon={<InfoIcon />} label="Acerca de" />
            <DesktopIcon icon={<FolderIcon />} label="Portafolio" />
            <DesktopIcon icon={<MailIcon />} label="Contacto" />
            <DesktopIcon icon={<LensIcon />} label="Links" />
          </nav>
        </Window>
      </main>

      <Taskbar />
    </>
  );
}
