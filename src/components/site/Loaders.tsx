import { useEffect, useState } from "react";

/** Dual-ring spinner. Sized by font size, coloured by text colour. */
export function Spinner({ className = "", label }: { className?: string; label?: string }) {
  return (
    <span role={label ? "status" : undefined} className={`inline-flex items-center ${className}`}>
      <span aria-hidden="true" className="spinner-ring" />
      {label && <span className="sr-only">{label}</span>}
    </span>
  );
}

/** Wave dots: "someone is typing". */
export function TypingDots({ label = "Thinking" }: { label?: string }) {
  return (
    <span role="status" className="wave-dots">
      <span aria-hidden="true" />
      <span aria-hidden="true" />
      <span aria-hidden="true" />
      <span className="sr-only">{label}…</span>
    </span>
  );
}

/** Striped bar for work with no known end (e.g. an upload). */
export function StripedBar({ label }: { label: string }) {
  return (
    <div role="status" className="w-full">
      <div className="striped-bar" aria-hidden="true" />
      <div className="mt-1 text-xs text-muted-foreground">{label}</div>
    </div>
  );
}

/** Progress steps: where something is in a fixed sequence. */
export function ProgressSteps({ steps, current }: { steps: string[]; current: number }) {
  return (
    <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs" aria-label="Progress">
      {steps.map((s, i) => {
        const done = i < current;
        const now = i === current;
        return (
          <li key={s} className="flex items-center gap-2" aria-current={now ? "step" : undefined}>
            <span
              className={`grid h-5 w-5 place-items-center rounded-full border text-[10px] font-semibold num ${
                done
                  ? "border-emerald-700 bg-emerald-700 text-white"
                  : now
                    ? "border-ink bg-ink text-white"
                    : "border-border text-muted-foreground"
              }`}
            >
              {done ? "✓" : i + 1}
            </span>
            <span className={now ? "font-semibold text-foreground" : "text-muted-foreground"}>
              {s}
            </span>
            {i < steps.length - 1 && <span aria-hidden="true" className="h-px w-6 bg-border" />}
          </li>
        );
      })}
    </ol>
  );
}

/** Countdown to a date, updated every minute. */
export function Countdown({ to, prefix = "Goes live in" }: { to: string; prefix?: string }) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 60_000);
    return () => clearInterval(t);
  }, []);
  const ms = new Date(to).getTime() - now;
  if (ms <= 0) return null;
  const d = Math.floor(ms / 864e5);
  const h = Math.floor((ms % 864e5) / 36e5);
  const m = Math.floor((ms % 36e5) / 6e4);
  const text = d > 0 ? `${d} d ${h} h` : h > 0 ? `${h} h ${m} min` : `${m} min`;
  return (
    <time dateTime={to} className="num text-xs text-muted-foreground">
      {prefix} <span className="font-semibold text-foreground">{text}</span>
    </time>
  );
}

/** Wraps an iframe and shows a spinner until it has loaded. */
export function FrameLoader({
  label,
  children,
}: {
  label: string;
  children: (onLoad: () => void) => React.ReactNode;
}) {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className="relative">
      {!loaded && (
        <div className="absolute inset-0 flex items-start justify-center pt-16 text-sm text-muted-foreground">
          <span className="flex items-center gap-2 text-primary">
            <Spinner />
            <span className="text-muted-foreground">{label}</span>
          </span>
        </div>
      )}
      {children(() => setLoaded(true))}
    </div>
  );
}
