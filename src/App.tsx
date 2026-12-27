import { useEffect, useState } from "react";
import { HERO, SERVICES, type UseId } from "./content";
import { About } from "./components/About";
import { Build } from "./components/Build";
import { Catalog } from "./components/Catalog";
import { Certifications } from "./components/Certifications";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { MobileBottomNav } from "./components/MobileBottomNav";
import { Nav } from "./components/Nav";
import { Planner } from "./components/Planner";
import { Process } from "./components/Process";
import { ProjectsGallery } from "./components/ProjectsGallery";
import { Services } from "./components/Services";
import { CERTIFICATIONS, PROJECTS, TESTIMONIALS } from "./lib/sections";
import { routeHref, useRoute, type RoutePath } from "./lib/router";

const BROWSER_BAR: Record<string, string> = {
  day: "#eef4ee",
  nil: "#eef4ee",
  night: "#0c1916",
  paper: "#eef4ee",
  door: "#eef4ee",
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
    summary: "Browse passenger, home, hospital, goods, industrial and panoramic lifts with specifications.",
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
    summary: "Chennai-based manufacturer of passenger and goods lifts, led by Prabhu Selvam.",
  },
];

function HomeDirectory() {
  return (
    <section
      data-tone="nil"
      aria-label="Explore PDN Elevators"
      className="border-t border-ink/15 bg-nil px-4 py-10 sm:px-5 md:px-12 md:py-24"
    >
      <div className="mx-auto max-w-[1500px]">
        <p className="text-xs font-semibold tracking-[0.14em] text-drive uppercase">
          Explore the site
        </p>
        <div className="mt-5 grid grid-cols-2 gap-3 md:mt-6 md:gap-6 lg:grid-cols-4">
          {HOME_PAGES.map((page) => (
            <a
              key={page.path}
              href={routeHref(page.path)}
              className="group flex flex-col justify-between rounded-[3px] border border-ink/15 bg-white p-3.5 transition-colors hover:border-ink md:p-6"
            >
              <div>
                <span className="font-mono text-xs tabular-nums text-door">{page.code}</span>
                <h2 className="mt-1.5 font-display text-base leading-tight md:mt-3 md:text-xl">{page.title}</h2>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-ink/75 md:mt-2.5 md:line-clamp-none md:text-sm">{page.summary}</p>
              </div>
              <span className="mt-2 inline-flex min-h-[44px] items-center text-xs font-semibold text-ink underline decoration-ink/30 underline-offset-4 transition-colors group-hover:decoration-ink md:mt-6 md:text-sm">
                Open →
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
          <Planner use={use} onChange={setUse} onBrowseCategory={setProductFilter} />
        )}
        {route === "/products" && <Catalog initialFilter={productFilter} />}
        {route === "/process" && (
          <>
            <Services items={SERVICES} />
            <Process />
            <ProjectsGallery projects={PROJECTS} testimonials={TESTIMONIALS} />
            <Certifications certifications={CERTIFICATIONS} />
          </>
        )}
        {route === "/about" && (
          <>
            <About overview={HERO.still} />
            <ProjectsGallery projects={PROJECTS} testimonials={TESTIMONIALS} />
          </>
        )}
        {route === "/contact" && <Contact />}
      </main>
      <Footer activeRoute={route} />
      <MobileBottomNav activeRoute={route} />
    </>
  );
}
