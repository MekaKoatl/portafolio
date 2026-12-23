import acerca from "@/assets/acerca.svg";
import contenido from "@/assets/contenido.svg";
import correo from "@/assets/correo.svg";
import mas from "@/assets/mas.svg";
import { DesktopIcon } from "@/components/DesktopIcon";
import { Taskbar } from "@/components/Taskbar";
import { Window } from "@/components/Window";
import { reader } from "@/lib/content";

/**
 * Pantalla de inicio: nombre, título, ventana INICIO con las secciones y barra inferior.
 * El nombre y el título salen de Keystatic (`src/content/perfil.json`).
 */
export default async function Home() {
  const perfil = await reader.singletons.perfil.readOrThrow();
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
          {perfil.nombre}
        </h1>
        <p className="mt-2 mb-5 text-lg font-bold sm:text-3xl">
          {perfil.tituloEs}
        </p>

        <Window title="INICIO">
          <nav className="flex flex-col p-2 sm:min-h-[356px] sm:flex-row sm:items-center sm:justify-center sm:gap-10">
            <DesktopIcon icon={acerca} label="Acerca de" />
            <DesktopIcon icon={contenido} label="Portafolio" />
            <DesktopIcon icon={correo} label="Contacto" />
            <DesktopIcon icon={mas} label="Links" />
          </nav>
        </Window>
      </main>

      <Taskbar />
    </>
  );
}
