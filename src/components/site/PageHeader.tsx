import type { ReactNode } from "react";
import { Orbit } from "./Orbit";

/** Dark page header: title, lead and optional actions. */
export function PageHeader({
  title,
  lead,
  children,
}: {
  title: string;
  lead?: string;
  children?: ReactNode;
}) {
  return (
    <section className="on-ink relative overflow-hidden bg-ink">
      <Orbit className="absolute -right-40 -top-44 h-136 w-136 text-primary md:-right-24" />
      <div className="container-editorial relative pb-10 pt-12 md:pb-12 md:pt-16">
        <h1 className="enter trim-cap max-w-4xl font-serif text-[clamp(1.875rem,3.4vw,2.75rem)] leading-[1.1] text-foreground">
          {title}
        </h1>
        {(lead || children) && (
          <div className="mt-6 border-t border-border pt-5 md:mt-8 md:grid md:grid-cols-12 md:gap-10">
            {lead && (
              <p className="max-w-2xl text-base leading-relaxed text-foreground/85 md:col-span-7">
                {lead}
              </p>
            )}
            {children && <div className="mt-6 md:col-span-5 md:mt-0">{children}</div>}
          </div>
        )}
      </div>
    </section>
  );
}
