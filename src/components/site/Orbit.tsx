/**
 * Decorative orbit lines, taken from the diagram on the Volume 1 cover.
 * Plain inline SVG: no image request and no JavaScript.
 * `open` leaves out the inner ring, to frame a portrait.
 */
export function Orbit({ className = "", open = false }: { className?: string; open?: boolean }) {
  return (
    <svg
      viewBox="0 0 600 600"
      aria-hidden="true"
      focusable="false"
      className={`pointer-events-none ${className}`}
      fill="none"
      stroke="currentColor"
    >
      <circle cx="300" cy="300" r="298" strokeOpacity="0.16" />
      <circle cx="300" cy="300" r="240" strokeOpacity="0.4" strokeDasharray="2 7" />
      {!open && <circle cx="300" cy="300" r="150" strokeOpacity="0.2" />}
    </svg>
  );
}
