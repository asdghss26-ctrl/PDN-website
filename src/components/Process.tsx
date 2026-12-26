import { useEffect, useRef, useState, type CSSProperties } from "react";
import { COMPANY, PROCESS } from "../content";
import { routeHref } from "../lib/router";
import { withoutMaintenanceCaveat } from "../utils/copy";
import { DotMatrix } from "./DotMatrix";
import { SCENES } from "./scenes";
import { SectionHeading } from "./SectionHeading";

/** Six landings in a row. The doors open as you arrive. */
export function Process() {
  const list = useRef<HTMLOListElement>(null);
  const [open, setOpen] = useState<boolean[]>(() => PROCESS.map(() => false));

  useEffect(() => {
    const watcher = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const i = Number((entry.target as HTMLElement).dataset.index);
          setOpen((now) => now.map((v, n) => v || n === i));
          watcher.unobserve(entry.target);
        }
      },
      { threshold: 0.4 },
    );
    list.current?.querySelectorAll("li").forEach((li) => watcher.observe(li));
    return () => watcher.disconnect();
  }, []);

  return (
    <section id="process" className="bg-surface py-12 md:py-16">
      <div className="container-page">
        <SectionHeading
          label="Engineering process"
          title="New lifts, maintenance and modernisation"
          line={`${COMPANY.fullName} is based in ${COMPANY.location}.`}
          action={
            <a href={routeHref("/contact")} className="doors">
              Request a quote
            </a>
          }
        />

        <ol
          ref={list}
          className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {PROCESS.map((step, i) => {
            const Scene = SCENES[i];
            return (
              <li
                key={step.title}
                data-index={i}
                className="flex flex-col overflow-hidden rounded-[3px] border border-ink/15 bg-card"
              >
                <div className="flex justify-center bg-primary pb-2 pt-3">
                  <DotMatrix glyphs={[String(i + 1)]} className="h-9" />
                </div>
                <div
                  className="landing relative min-h-[15rem] grow overflow-hidden border-x-[4px] border-ink/15 bg-page px-4 pt-4"
                  data-open={open[i]}
                  style={{ "--wait": `${(i % 3) * 90}ms` } as CSSProperties}
                >
                  <div className="flex h-full min-h-[inherit] flex-col">
                    <h3 className="font-display text-base leading-tight md:text-lg">
                      {step.title}
                    </h3>
                    <p className="mb-4 mt-2 text-sm leading-relaxed text-ink/80">
                      {withoutMaintenanceCaveat(step.text)}
                    </p>
                    {Scene && <Scene />}
                  </div>
                  <div aria-hidden="true">
                    <div className="panel panel-left absolute inset-y-0 left-0 w-1/2 overflow-hidden border-r border-ink/15 bg-surface">
                      <span className="absolute inset-y-0 left-0 grid w-[200%] place-items-center font-display text-[7rem] leading-none text-ink/70">
                        {i + 1}
                      </span>
                    </div>
                    <div className="panel panel-right absolute inset-y-0 right-0 w-1/2 overflow-hidden bg-surface">
                      <span className="absolute inset-y-0 right-0 grid w-[200%] place-items-center font-display text-[7rem] leading-none text-ink/70">
                        {i + 1}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="h-2 bg-primary" />
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
