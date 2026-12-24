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
  day: "#c6d6c9",
  nil: "#c6d6c9",
  night: "#0c1916",
  paper: "#eef3ec",
  door: "#1d4d3f",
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

const HOME_PAGES: { path: RoutePath; code: string; title: string; summary: string }[] = [
  {
    path: "/planner",
    code: "01",
    title: "Lift Options",
    summary: "Configure a lift by building use, drive system, shaft layout and cabin finishes.",
  },
  {
    path: "/products",
    code: "02",
    title: "Products & Specifications",
    summary: "Browse all 50 passenger, home, hospital, goods, industrial and panoramic lifts with full specifications.",
  },
  {
    path: "/process",
    code: "03",
    title: "Services",
    summary: "New installations, maintenance across Tamil Nadu, Kerala, Karnataka and Andhra Pradesh, and modernisation.",
  },
  {
    path: "/about",
    code: "04",
    title: "About PDN Elevators",
    summary: "Chennai-based manufacturer with 7+ years of experience, led by Prabhu Selvam.",
  },
];

function HomeDirectory() {
  return (
    <section
      data-tone="paper"
      aria-label="Explore PDN Elevators"
      className="bg-paper px-5 py-20 md:px-12 md:py-24"
    >
      <div className="mx-auto max-w-[1500px]">
        <p className="text-xs font-semibold tracking-[0.14em] text-drive uppercase">
          Explore the site
        </p>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {HOME_PAGES.map((page) => (
            <a
              key={page.path}
              href={routeHref(page.path)}
              className="group flex flex-col justify-between rounded-[3px] border border-ink/15 bg-nil/65 p-6 transition-colors hover:border-ink hover:bg-nil"
            >
              <div>
                <span className="font-mono text-xs tabular-nums text-door">{page.code}</span>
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
  const [productFilter, setProductFilter] = useState<UseId | "all">("all");
  const route = useRoute();
  useTone(route);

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
        {route === "/planner" && (
          <>
            <Planner use={use} onChange={setUse} onBrowseCategory={setProductFilter} />
            <About overview={HERO.still} tone="nil" />
          </>
        )}
        {route === "/products" && <Catalog initialFilter={productFilter} />}
        {route === "/process" && (
          <>
            <About overview={HERO.still} />
            <Services items={SERVICES} />
            <Process />
            <ProjectsGallery projects={PROJECTS} />
            <Certifications certifications={CERTIFICATIONS} />
          </>
        )}
        {route === "/about" && (
          <>
            <About overview={HERO.still} />
            <ProjectsGallery projects={PROJECTS} />
            <Services items={SERVICES} />
          </>
        )}
        {route === "/contact" && <Contact />}
      </main>
      <Footer activeRoute={route} />
    </>
  );
}
