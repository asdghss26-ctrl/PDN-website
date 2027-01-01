import { useEffect, useState } from "react";
import { HERO, SERVICES, type UseId } from "./content";
import { About } from "./components/About";
import { Build } from "./components/Build";
import { Catalog } from "./components/Catalog";
import { Certifications } from "./components/Certifications";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { Nav } from "./components/Nav";
import { Planner } from "./components/Planner";
import { Process } from "./components/Process";
import { ProjectsGallery } from "./components/ProjectsGallery";
import { Services } from "./components/Services";
import { CERTIFICATIONS, PROJECTS } from "./lib/sections";
import { routeHref, useRoute, type RoutePath } from "./lib/router";

const BROWSER_BAR: Record<string, string> = {
  day: "#dce8df",
  nil: "#dce8df",
  night: "#0c1b14",
  paper: "#f3f1e8",
  door: "#163d2d",
};

/** Tell the top bar which section it is lying over, so its colours always match. */
function useTone(route: RoutePath) {
  useEffect(() => {
    let queued = 0;
    const read = () => {
      queued = 0;
      for (const el of document.querySelectorAll<HTMLElement>("main [data-tone], footer")) {
        const r = el.getBoundingClientRect();
        if (r.top <= 36 && r.bottom > 36) {
          const tone = el.dataset.tone ?? "day";
          document.documentElement.setAttribute("data-tone", tone);
          document.querySelector('meta[name="theme-color"]')?.setAttribute("content", BROWSER_BAR[tone]);
          return;
        }
      }
    };
    const queue = () => {
      if (!queued) queued = requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    window.addEventListener("tonechange", queue);
    return () => {
      cancelAnimationFrame(queued);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      window.removeEventListener("tonechange", queue);
    };
  }, [route]);
}

/** Reveal marked sections once on scroll. */
function useReveal(route: RoutePath) {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (!els.length) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      els.forEach((el) => el.classList.add("is-shown"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-shown");
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    els.forEach((el) => {
      if (!el.classList.contains("is-shown")) io.observe(el);
    });
    return () => io.disconnect();
  }, [route]);
}

const HOME_PAGES: { path: RoutePath; code: string; title: string; summary: string }[] = [
  {
    path: "/planner",
    code: "01",
    title: "Lift Options",
    summary: "Browse lift uses and the systems and finishes available across the range.",
  },
  {
    path: "/products",
    code: "02",
    title: "Products & Services",
    summary: "Passenger, home, hospital, goods, industrial and panoramic lifts, installation, maintenance and modernisation.",
  },
  {
    path: "/process",
    code: "03",
    title: "Services",
    summary: "Manufacture in Chennai, new installations, maintenance in Tamil Nadu, Kerala, Karnataka and Andhra Pradesh, and modernisation.",
  },
  {
    path: "/contact",
    code: "04",
    title: "Contact & Quotation",
    summary: "Based in Chennai, Tamil Nadu, India. Pricing is by quotation on request.",
  },
];

function HomeDirectory() {
  return (
    <section
      data-tone="paper"
      aria-label="Explore PDN Elevators"
      className="bg-paper px-5 py-20 md:px-12 md:py-24"
    >
      <div data-reveal className="reveal mx-auto max-w-[1500px]">
        <p className="text-xs font-semibold tracking-[0.14em] text-drive uppercase">
          Explore the site
        </p>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {HOME_PAGES.map((page) => (
            <a
              key={page.path}
              href={routeHref(page.path)}
              className="lift-card group flex flex-col justify-between rounded-[3px] border border-ink/15 bg-white/70 p-6 hover:border-ink hover:bg-white"
            >
              <div>
                <span className="font-mono text-xs tabular-nums text-drive">{page.code}</span>
                <h2 className="mt-3 font-display text-xl leading-tight">{page.title}</h2>
                <p className="mt-2.5 text-sm leading-relaxed text-ink/75">{page.summary}</p>
              </div>
              <span className="mt-6 text-sm font-semibold text-ink underline decoration-ink/30 underline-offset-4 transition-colors group-hover:decoration-ink">
                Open page →
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function App() {
  const [use, setUse] = useState<UseId>("homes");
  const route = useRoute();
  useTone(route);
  useReveal(route);

  return (
    <>
      <Nav activeRoute={route} />
      <main>
        {route === "/" && (
          <>
            <Build />
            <HomeDirectory />
          </>
        )}
        {route === "/planner" && <Planner use={use} onChange={setUse} />}
        {route === "/products" && <Catalog />}
        {route === "/process" && (
          <>
            <About overview={HERO.still} />
            <Services items={SERVICES} />
            <Process />
            <ProjectsGallery projects={PROJECTS} />
            <Certifications certifications={CERTIFICATIONS} />
          </>
        )}
        {route === "/contact" && <Contact />}
      </main>
      <Footer activeRoute={route} />
    </>
  );
}
