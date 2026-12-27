import { useEffect, useRef, useState } from "react";
import { createStage, type Box, type Frame, type Stage } from "../three/stage";
import { SCREENS, ramp, settledAt, smooth, timeAt } from "../three/timeline";
import type { FinishId } from "../three/materials";
import type { RideStatus } from "../three/ride";
import { COLOUR_KEY, HERO, STEPS, type Callout } from "../content";
import { goToStep } from "../lib/scroll";
import still from "../assets/lift-apart.webp";
import { FinishPicker } from "./FinishPicker";
import { RidePanel } from "./RidePanel";

export const WIDE = "(min-width: 1024px) or ((min-width: 640px) and (min-aspect-ratio: 13/10))";
const END = STEPS.length;
const POWER = 7;
const RIDE = 8;

type Rgb = [number, number, number];
const DAY: { scene: Rgb; ink: Rgb } = { scene: [238, 244, 238], ink: [19, 35, 29] };
const NIGHT: { scene: Rgb; ink: Rgb } = { scene: [224, 234, 226], ink: [19, 35, 29] };
const mix = (a: Rgb, b: Rgb, k: number) =>
  `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k)).join(" ")})`;

/** How far a text block has come in and gone out at scroll time s. Block 0 is the opening. */
function presence(i: number, s: number) {
  /* The first step comes in early, while its two rails still stand alone. */
  const lead = i === 1 ? 0.16 : 0;
  const come = i === 0 ? 1 : smooth(ramp(s, i - 0.48 - lead, i - 0.28 - lead));
  const go = i === END ? 0 : i === 0 ? smooth(ramp(s, 0.1, 0.3)) : smooth(ramp(s, i + 0.36, i + 0.5));
  return { come, go };
}

interface Note extends Callout {
  from: number;
  to: number;
}

const NOTES: Note[] = STEPS.flatMap((step, i) =>
  step.callouts.map((c) => ({
    ...c,
    from: i + 1 === RIDE ? RIDE - 0.1 : (c.when ?? Math.max(settledAt(c.part) - 0.03, i + 0.62)),
    to: i + 1 === END ? Infinity : i + 1.37,
  })),
);

const PARKED: RideStatus = { phase: "parked", floor: 0, target: 0, arrow: " ", drop: 0 };

export function Build() {
  const section = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const stage = useRef<Stage | null>(null);
  const blocks = useRef<(HTMLDivElement | null)[]>([]);
  const labels = useRef<(HTMLSpanElement | null)[]>([]);
  const lines = useRef<(SVGGElement | null)[]>([]);
  const colourKey = useRef<HTMLUListElement>(null);
  const veil = useRef<HTMLDivElement>(null);
  const [ride, setRide] = useState<RideStatus>(PARKED);
  const [finish, setFinish] = useState<FinishId>("oak");
  const [supported, setSupported] = useState(true);
  const [staticView, setStaticView] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false,
  );
  const [compactScroll, setCompactScroll] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth < 768 : false,
  );

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const sync = () => setCompactScroll(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (staticView) return;
    const root = section.current!;
    const box = pin.current!;
    const view = { w: 1, h: 1, wide: true };
    let widths: number[] = NOTES.map(() => 120);
    let tops: number[] = [];
    let dark = -1;

    /** Room for the model: beside the text on wide screens, centred above the text on narrow ones. */
    const safeAt = (s: number): Box => {
      const { w, h, wide } = view;
      if (wide) return { x: w * 0.4, y: 84, w: w * 0.505, h: h - 84 - 30 };
      const i = Math.min(END, Math.floor(s));
      const from = tops[i] ?? h * 0.58;
      const to = tops[i + 1] ?? from;
      const top = from + (to - from) * smooth(ramp(s - i, 0.3, 0.7));
      const padX = 16;
      return { x: padX, y: 68, w: w - padX * 2, h: Math.max(h * 0.32, top - 24 - 68) };
    };

    const onFrame = ({ s, night, focus, locate }: Frame) => {
      if (Math.abs(night - dark) > 0.002) {
        dark = night;
        root.style.setProperty("--scene", mix(DAY.scene, NIGHT.scene, night));
        root.style.setProperty("--scene-ink", mix(DAY.ink, NIGHT.ink, night));
        const tone = night > 0.5 ? "night" : "day";
        if (root.dataset.tone !== tone) {
          root.dataset.tone = tone;
          window.dispatchEvent(new Event("tonechange"));
        }
      }

      blocks.current.forEach((el, i) => {
        if (!el) return;
        const { come, go } = presence(i, s);
        const alpha = come * (1 - go);
        el.style.opacity = alpha.toFixed(3);
        el.style.transform = `translate3d(0, ${((1 - come) * 64 - go * 64).toFixed(1)}px, 0)`;
        el.style.pointerEvents = alpha > 0.6 ? "auto" : "none";
        if (i === 0 || i === POWER || i === RIDE) el.inert = alpha < 0.5;
      });

      if (colourKey.current) {
        const { come, go } = presence(POWER, s);
        colourKey.current.style.opacity = (1 - come * (1 - go)).toFixed(3);
      }

      if (veil.current) veil.current.style.opacity = focus.toFixed(3);

      const safe = safeAt(s);
      const floor = safe.y + safe.h - (view.wide ? 6 : 58);
      const scale = view.wide ? Math.min(1, view.h / 860) : Math.min(1, view.w / 780);
      NOTES.forEach((note, i) => {
        const label = labels.current[i];
        const line = lines.current[i];
        if (!label || !line) return;
        let alpha = ramp(s, note.from, note.from + 0.07) * (1 - ramp(s, note.to, note.to + 0.1));
        if (note.to === Infinity) alpha *= 1 - ramp(focus, 0, 0.3);
        if (!view.wide && !note.small) alpha = 0;
        const point = alpha > 0.01 ? locate(note.part, note.at) : null;
        if (!point) {
          label.style.opacity = line.style.opacity = "0";
          return;
        }
        const left = note.dx < 0;
        const width = widths[i];
        const min = view.wide ? safe.x - 30 : 10;
        const max = view.wide ? view.w - 84 : view.w - 44;
        let x = point.x + note.dx * scale;
        x = left ? Math.max(x, min + width) : Math.min(x, max - width);
        const y = Math.min(Math.max(point.y + note.dy * scale, 84), floor);
        label.style.opacity = line.style.opacity = alpha.toFixed(3);
        label.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(${left ? "-100%" : "0"}, -50%)`;
        const stroke = line.firstElementChild!;
        const dot = line.lastElementChild!;
        stroke.setAttribute("x1", point.x.toFixed(1));
        stroke.setAttribute("y1", point.y.toFixed(1));
        stroke.setAttribute("x2", x.toFixed(1));
        stroke.setAttribute("y2", y.toFixed(1));
        dot.setAttribute("cx", point.x.toFixed(1));
        dot.setAttribute("cy", point.y.toFixed(1));
      });
    };

    const wideQuery = window.matchMedia(WIDE);
    const measure = () => {
      const w = box.clientWidth;
      const h = box.clientHeight;
      view.w = w;
      view.h = h;
      view.wide = wideQuery.matches;
      tops = blocks.current.map((el) => {
        const words = el?.firstElementChild as HTMLElement | null;
        return words ? el!.parentElement!.offsetTop + words.offsetTop : h * 0.6;
      });
      widths = NOTES.map((_, i) => labels.current[i]?.offsetWidth ?? 120);
      stage.current?.resize(w, h, safeAt);
    };
    document.fonts.ready.then(measure);

    const onScroll = () => {
      const r = root.getBoundingClientRect();
      const track = r.height - box.clientHeight;
      stage.current?.setScroll(timeAt(Math.min(1, Math.max(0, -r.top / track))));
    };

    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      stage.current?.setPointer(
        (e.clientX / window.innerWidth) * 2 - 1,
        (e.clientY / window.innerHeight) * 2 - 1,
      );
    };

    /* Let the words paint first, then build the model. */
    let gone = false;
    const timer = window.setTimeout(async () => {
      try {
        const made = await createStage(canvas.current!, {
          calm: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
          onFrame,
          onRide: setRide,
        });
        if (gone) {
          made.dispose();
          return;
        }
        stage.current = made;
      } catch {
        if (!gone) setSupported(false);
        return;
      }
      measure();
      onScroll();
      if (window.scrollY > window.innerHeight * 0.4) stage.current.settle();
      root.dataset.ready = "true";
      watcher.observe(root);
    }, 60);

    const watcher = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) stage.current?.start();
      else stage.current?.stop();
    });
    const sizer = new ResizeObserver(measure);
    sizer.observe(box);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointer, { passive: true });

    return () => {
      gone = true;
      window.clearTimeout(timer);
      watcher.disconnect();
      sizer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointer);
      stage.current?.dispose();
      stage.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [staticView]);

  const title =
    "font-display text-[clamp(1.25rem,5.5vw,1.65rem)] leading-[1.06] tracking-[-0.015em] wide:text-[clamp(1.6rem,min(3.5vw,7.4vh),3.5rem)]";
  const text =
    "mt-3 max-w-[42ch] text-base leading-snug wide:mt-6 wide:text-[clamp(1.0625rem,1.25vw,1.5rem)] short:mt-3 short:text-[0.95rem] short:leading-snug";

  if (!supported || staticView) {
    return (
      <section id="build" data-tone="paper" className="bg-paper px-4 pb-12 pt-24 text-ink sm:px-5 md:px-12 md:pb-20 md:pt-28">
        <div className="mx-auto grid max-w-[1500px] items-center gap-8 lg:grid-cols-2 lg:gap-10">
          <div className="min-w-0">
            <h1 className="font-display text-[clamp(1.45rem,6.5vw,2rem)] leading-[1.06] tracking-[-0.02em] md:text-[clamp(2.5rem,5vw,5rem)] md:leading-[0.98]">
              {HERO.title}
            </h1>
            <p className="mt-4 max-w-[40ch] text-base leading-relaxed text-ink/85 md:mt-6 md:text-lg">
              {HERO.still}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4 md:mt-8">
              <a href="#/planner" className="doors min-h-[44px]">
                Explore lift options
              </a>
              {supported && (
                <button
                  type="button"
                  onClick={() => setStaticView(false)}
                  className="inline-flex min-h-[44px] items-center rounded-[3px] border-2 border-ink/25 bg-white px-4 text-sm font-semibold text-ink transition-colors hover:border-ink"
                >
                  Interactive 3D view
                </button>
              )}
            </div>
          </div>
          <img
            src={still}
            alt="The parts of a lift, pulled apart: machine, car frame, cabin, doors, counterweight and rails."
            className="mx-auto w-full max-w-[540px] rounded-[3px] border border-ink/15 bg-nil/40 lg:max-w-none"
          />
        </div>
        <ol className="mx-auto mt-10 grid max-w-[1500px] gap-4 md:mt-16 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
          {STEPS.slice(0, 6).map((step, idx) => (
            <li
              key={step.name}
              className="rounded-[3px] border border-ink/15 border-t-2 border-t-drive bg-white p-5 md:p-6"
            >
              <span className="font-mono text-xs font-semibold text-drive">
                0{idx + 1}
              </span>
              <h2 className="mt-2 font-display text-2xl leading-tight">{step.title}</h2>
              <p className="mt-2.5 max-w-[42ch] text-base leading-relaxed text-ink/80 md:text-sm">
                {step.text}
              </p>
            </li>
          ))}
        </ol>
      </section>
    );
  }

  return (
    <section
      id="build"
      ref={section}
      data-tone="day"
      aria-label="How a lift goes together"
      className="scene relative"
      style={{ height: `${Math.round(SCREENS * (compactScroll ? 65 : 100) + 100)}vh` }}
    >
      <div ref={pin} className="sticky top-0 h-svh overflow-hidden">
        <canvas
          ref={canvas}
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
        />

        <div className="lintel pointer-events-none absolute inset-x-0 top-0 h-24" />
        <div
          ref={veil}
          style={{ opacity: 0 }}
          className="pointer-events-none absolute inset-y-0 left-0 hidden w-[56%] bg-linear-to-r from-(--scene) from-60% to-transparent wide:block"
        />

        <svg className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
          {NOTES.map((note, i) => (
            <g
              key={i}
              ref={(el) => {
                lines.current[i] = el;
              }}
              style={{ opacity: 0 }}
            >
              <line stroke="currentColor" strokeWidth="1.25" />
              <circle r="3.5" fill="var(--color-turn)" stroke="currentColor" strokeWidth="1.25">
                <title>{note.label}</title>
              </circle>
            </g>
          ))}
        </svg>
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          {NOTES.map((note, i) => (
            <span
              key={i}
              ref={(el) => {
                labels.current[i] = el;
              }}
              style={{ opacity: 0 }}
              className="tag absolute left-0 top-0 whitespace-nowrap rounded-[2px] px-2 py-1 text-sm font-semibold leading-none wide:text-[0.95rem]"
            >
              {note.label}
            </span>
          ))}
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 top-[56%] wide:inset-y-0 wide:left-0 wide:right-auto wide:w-[45%]">
          <div
            ref={(el) => {
              blocks.current[0] = el;
            }}
            className="absolute inset-0 flex flex-col justify-end px-4 pb-20 wide:justify-center wide:pb-0 wide:pl-12 wide:pr-0 short:pt-14"
          >
            <div className="words max-w-full">
              <h1 className="font-display text-[clamp(1.45rem,6.5vw,2rem)] leading-[1.06] tracking-[-0.02em] wide:text-[clamp(1.8rem,min(4.9vw,11vh),5.6rem)] wide:leading-[0.98] short:text-[1.7rem]">
                {HERO.title}
              </h1>
              <p className="mt-3 max-w-[36ch] text-base leading-snug wide:mt-6 wide:text-[clamp(1.0625rem,1.25vw,1.5rem)] wide:leading-normal short:mt-2 short:text-[0.875rem] short:leading-snug">
                {HERO.text}
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 wide:mt-8 short:mt-3 short:gap-x-4">
                <a href="#/planner" className="doors">
                  Explore lift options
                </a>
                <button
                  type="button"
                  onClick={() => goToStep(1)}
                  className="group flex items-center gap-3 font-semibold"
                >
                  <span className="call size-12 group-hover:border-turn group-hover:bg-turn">
                    <svg viewBox="0 0 20 20" className="size-4" aria-hidden="true">
                      <path d="M10 17 2 4h16z" fill="currentColor" />
                    </svg>
                  </span>
                  Start the build
                </button>
              </div>
            </div>
          </div>

          {STEPS.map((step, i) => (
            <div
              key={step.name}
              ref={(el) => {
                blocks.current[i + 1] = el;
              }}
              style={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col justify-end px-4 pb-20 wide:justify-center wide:pb-0 wide:pl-12 wide:pr-[4vw] short:pt-14"
            >
              <div className="words">
                <h2 className={title}>{step.title}</h2>
                <p className={text}>{step.text}</p>
                {i + 1 === POWER && (
                  <FinishPicker
                    value={finish}
                    onChange={(id) => {
                      setFinish(id);
                      stage.current?.setFinish(id);
                    }}
                  />
                )}
                {i + 1 === RIDE && (
                  <RidePanel status={ride} onCall={(f) => stage.current?.call(f)} />
                )}
              </div>
            </div>
          ))}
        </div>

        <ul
          ref={colourKey}
          className="pointer-events-none absolute bottom-8 left-12 hidden gap-6 text-sm font-medium wide:flex wide:short:hidden"
        >
          {COLOUR_KEY.map((k) => (
            <li key={k.text} className="flex items-center gap-2">
              <span className={`size-3.5 rounded-[2px] ${k.tone}`} />
              {k.text}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
