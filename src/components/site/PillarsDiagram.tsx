/**
 * The four editorial pillars around Student Learning, redrawn from the
 * Volume 1, Issue 1 cover. The nodes move out from the centre as the diagram
 * scrolls into view (CSS only, see .pillar-node in styles.css).
 */
const NODES = [
  { label: "Research", x: 250, y: 74, dx: 0, dy: 90 },
  { label: "Policy", x: 426, y: 250, dx: -90, dy: 0 },
  { label: "Practice", x: 250, y: 426, dx: 0, dy: -90 },
  { label: "Leadership", x: 74, y: 250, dx: 90, dy: 0 },
] as const;

export function PillarsDiagram({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 500 500"
      role="img"
      aria-label="Student learning at the centre, connected to the four editorial pillars: Research, Policy, Practice and Leadership."
      className={`pillars ${className}`}
    >
      <circle
        cx="250"
        cy="250"
        r="176"
        fill="none"
        stroke="var(--primary)"
        strokeWidth="1.5"
        strokeDasharray="2 7"
      />
      <path
        d="M250 122V168M378 250H332M250 378V332M122 250H168"
        stroke="var(--primary)"
        strokeWidth="1.5"
      />
      {NODES.map((n) => (
        <g
          key={n.label}
          className="pillar-node"
          style={{ "--dx": `${n.dx}px`, "--dy": `${n.dy}px` } as React.CSSProperties}
        >
          <circle cx={n.x} cy={n.y} r="56" fill="var(--ink)" stroke="var(--primary)" />
          <text
            x={n.x}
            y={n.y + 6}
            textAnchor="middle"
            fontSize="17"
            fontWeight="600"
            fill="oklch(0.97 0.008 90)"
          >
            {n.label}
          </text>
        </g>
      ))}
      <circle cx="250" cy="250" r="82" fill="var(--primary)" />
      <text
        x="250"
        textAnchor="middle"
        fontSize="23"
        fill="var(--primary-foreground)"
        className="font-serif"
      >
        <tspan x="250" y="246">
          Student
        </tspan>
        <tspan x="250" y="273">
          Learning
        </tspan>
      </text>
    </svg>
  );
}
