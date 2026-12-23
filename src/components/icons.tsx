/**
 * Íconos dibujados en código, para los que no hay SVG original en `src/assets/`.
 * Son decorativos (`aria-hidden`): el texto del botón que los acompaña
 * es lo que leen los lectores de pantalla. El tamaño se controla con `className`.
 */

/** Props comunes de los íconos. */
type IconProps = { className?: string };

/** Bocina con ondas. Botón de sonido. */
export function SoundIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 80 56" className={className} aria-hidden="true">
      <path
        d="M6 20h12l16-14v44L18 36H6z"
        fill="#b9b9b9"
        stroke="#020315"
        strokeWidth="2"
      />
      <path
        d="M44 18a12 12 0 0 1 0 20M52 12a20 20 0 0 1 0 32M60 7a28 28 0 0 1 0 42"
        fill="none"
        stroke="#55ABAA"
        strokeWidth="4"
      />
    </svg>
  );
}
