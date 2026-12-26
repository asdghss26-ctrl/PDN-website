import { useState } from "react";
import { COMPANY, HERO, SERVICES, type UseId } from "./content";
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
import { SectionHeading } from "./components/SectionHeading";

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
      className="bg-surface py-12 md:py-16"
    >
      <div className="container-page">
        <SectionHeading
          label="Explore the site"
          title={COMPANY.name}
          line={COMPANY.location}
          action={
            <a href={routeHref("/contact")} className="doors">
              Request a quote
            </a>
          }
        />
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {HOME_PAGES.map((page) => (
            <a
              key={page.path}
              href={routeHref(page.path)}
              className="card group flex min-h-[176px] flex-col justify-between transition-colors hover:border-primary focus-visible:border-primary"
            >
              <div>
                <span className="text-xs font-semibold tabular-nums text-primary">{page.code}</span>
                <h3 className="mt-2 font-display text-lg leading-tight">{page.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/80">{page.summary}</p>
              </div>
              <span className="mt-6 text-sm font-semibold text-primary underline decoration-primary/40 underline-offset-4 transition-colors group-hover:decoration-primary">
                Open page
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
