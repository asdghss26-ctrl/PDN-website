import { useEffect, useRef, useState, type CSSProperties } from "react";
import { PROCESS, COMPANY } from "../content";
import { DotMatrix } from "./DotMatrix";
import { SCENES } from "./scenes";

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
      { threshold: 0.45 },
    );
    list.current?.querySelectorAll("li").forEach((li) => watcher.observe(li));
    return () => watcher.disconnect();
  }, []);

  return (
    <section id="process" data-tone="nil" className="bg-nil px-5 pb-20 pt-24 md:px-12 md:pb-28 md:pt-32">
      <div className="mx-auto max-w-[1500px]">
        <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-5">
          <div>
            <span className="inline-block rounded-[3px] bg-ink/10 px-3 py-1 text-xs font-semibold tracking-wider text-ink uppercase">
              Turnkey Elevator Execution
            </span>
            <h2 className="mt-3 max-w-[16ch] font-display text-[clamp(2rem,4.2vw,3.75rem)] leading-[1.02] tracking-[-0.015em]">
              From site survey to running lift
            </h2>
          </div>
          <p className="max-w-[46ch] pb-1 text-[0.98rem]">
            {COMPANY.fullName} oversees every project with dedicated in-house engineering fitters. From initial civil shaft laser audits through CAD GA drawings to statutory load testing and long-term AMC.
          </p>
        </div>

        {/* Company highlights row */}
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 border-y border-ink/20 py-4">
          {COMPANY.stats.map((s) => (
            <div key={s.label} className="text-center sm:text-left">
              <span className="font-display text-2xl text-drive md:text-3xl">{s.value}</span>
              <p className="text-xs font-semibold uppercase tracking-wider text-ink/70">{s.label}</p>
            </div>
          ))}
        </div>

        <ol ref={list} className="mt-10 grid grid-cols-2 gap-x-3 gap-y-6 md:mt-14 md:grid-cols-3 md:gap-x-4 xl:grid-cols-6">
          {PROCESS.map((step, i) => {
            const Scene = SCENES[i];
            return (
              <li key={step.title} data-index={i} className="flex flex-col">
                <div className="flex justify-center rounded-t-[3px] bg-ink pb-2.5 pt-3">
                  <DotMatrix glyphs={[String(i + 1)]} className="h-9" />
                </div>
                <div
                  className="landing relative min-h-[21rem] grow overflow-hidden border-x-[7px] border-ink md:min-h-[25rem]"
                  data-open={open[i]}
                  style={{ "--wait": `${(i % 6) * 90}ms` } as CSSProperties}
                >
                  <div className="flex h-full min-h-[inherit] flex-col bg-[linear-gradient(to_bottom,#fffaf0,#ffe9c2)] px-3.5 pt-5 md:px-5 md:pt-7">
                    <h3 className="font-display text-base leading-tight md:text-lg">{step.title}</h3>
                    <p className="mb-6 mt-3 text-[0.92rem] leading-snug md:mt-4 md:text-sm text-ink/85">{step.text}</p>
                    {Scene && <Scene />}
                  </div>
                  <div aria-hidden="true">
                    <div className="panel panel-left absolute inset-y-0 left-0 w-1/2 overflow-hidden border-r border-ink bg-door">
                      <span className="absolute inset-y-0 left-0 grid w-[200%] place-items-center font-display text-[8.5rem] leading-none text-nil md:text-[12rem]">
                        {i + 1}
                      </span>
                    </div>
                    <div className="panel panel-right absolute inset-y-0 right-0 w-1/2 overflow-hidden bg-door">
                      <span className="absolute inset-y-0 right-0 grid w-[200%] place-items-center font-display text-[8.5rem] leading-none text-nil md:text-[12rem]">
                        {i + 1}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="h-2 bg-ink" />
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
