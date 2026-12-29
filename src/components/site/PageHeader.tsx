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
      <Orbit className="absolute -right-40 -top-44 h-[34rem] w-[34rem] text-primary md:-right-24" />
      <div className="container-editorial relative pb-12 pt-16 md:pb-16 md:pt-28">
        <h1 className="enter max-w-4xl font-serif text-[clamp(2.5rem,6vw,5rem)] leading-[1.02] text-foreground">
          {title}
        </h1>
        {(lead || children) && (
          <div className="mt-8 border-t border-border pt-6 md:mt-12 md:grid md:grid-cols-12 md:gap-10">
            {lead && (
              <p className="max-w-2xl text-base leading-relaxed text-foreground/85 md:col-span-7 md:text-lg">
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
