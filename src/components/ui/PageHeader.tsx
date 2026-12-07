import type { ReactNode } from "react";
import { Eyebrow } from "./Eyebrow";
import { Reveal } from "./Reveal";

type Props = {
  label: string;
  title: string;
  intro?: ReactNode;
  children?: ReactNode;
};

/** Editorial page opener used by every inner page. */
export function PageHeader({ label, title, intro, children }: Props) {
  return (
    <header className="container-page pt-36 pb-16 md:pt-48 md:pb-24">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
        <Reveal className="lg:col-span-7">
          <Eyebrow>{label}</Eyebrow>
          <h1 className="mt-8 text-display">{title}</h1>
        </Reveal>
        {intro ? (
          <Reveal delay={0.15} className="lg:col-span-4 lg:col-start-9">
            <p className="text-lead text-stone">{intro}</p>
          </Reveal>
        ) : null}
      </div>
      {children}
      <div aria-hidden className="mt-16 h-px w-full bg-line md:mt-24" />
    </header>
  );
}
