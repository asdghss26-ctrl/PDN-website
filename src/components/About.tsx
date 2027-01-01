import { useState, type CSSProperties } from "react";
import { COMPANY } from "../content";
import { routeHref } from "../lib/router";
import { cn } from "../utils/cn";

interface Props {
  overview?: string;
  tone?: "paper" | "nil";
}

type AboutTabId =
  | "overview"
  | "vision"
  | "why"
  | "quality"
  | "industries"
  | "infra"
  | "rd";

const ABOUT_TABS: { id: AboutTabId; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "vision", label: "Vision & Mission" },
  { id: "why", label: "Why us" },
  { id: "quality", label: "Quality Assurance" },
  { id: "industries", label: "Industries We Serve" },
  { id: "infra", label: "Infrastructure" },
  { id: "rd", label: "R&D" },
];

const COMPANY_FACTS = [
  { label: "Owner", value: COMPANY.proprietor },
  { label: "Business Type", value: "Manufacturer" },
  { label: "Based in", value: `${COMPANY.city}, Tamil Nadu` },
  { label: "Maintenance Coverage", value: COMPANY.maintenanceStates },
];

const WHY_US = [
  {
    title: "Diverse Elevator Portfolio",
    description:
      "Passenger, residential, hospital, goods, hydraulic and capsule lifts.",
  },
  {
    title: "Customized Solutions",
    description:
      "Lift configurations selected according to building type and travel requirements.",
  },
  {
    title: "Professional Installation",
    description:
      "Complete installation services supporting smooth project execution.",
  },
  {
    title: "Quality-Focused Products",
    description:
      "Stainless steel, glass and mild steel cabins built for daily use.",
  },
];

const INDUSTRIES = [
  {
    name: "Residential Buildings",
    description:
      "Home elevators, residential passenger lifts, glass lifts and compact mobility solutions.",
  },
  {
    name: "Commercial Buildings",
    description:
      "Passenger and automatic elevator systems for offices, hotels, malls and showrooms.",
  },
  {
    name: "Industrial Buildings",
    description:
      "Heavy-duty industrial elevator solutions for factories and production facilities.",
  },
  {
    name: "Warehouses & Logistics Facilities",
    description:
      "Goods and combined goods-passenger lifts for moving freight and staff.",
  },
];

const ABOUT_SUMMARY =
  "PDN Elevators & Engineering Services manufactures passenger, residential, hospital, goods, hydraulic and capsule lifts in Chennai, Tamil Nadu, and provides installation, modernisation and maintenance services.";

const staggerStyle = (index: number) => ({ "--i": index }) as CSSProperties;

export function About({ tone = "paper" }: Props) {
  const [activeTab, setActiveTab] = useState<AboutTabId>("overview");

  return (
    <section
      id="about"
      data-tone={tone}
      className={cn(
        "min-h-[calc(100svh-10rem)] px-4 pb-10 text-ink sm:px-5 md:px-12 md:pb-24",
        tone === "nil" ? "bg-nil pt-20 md:pt-24" : "bg-paper pt-24 md:pt-28",
      )}
    >
      <div className="mx-auto max-w-[1500px]">
        {/* Consistent page heading style */}
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4 border-b border-sand-border pb-5 md:pb-6">
          <div className="min-w-0">
            <p className="text-xs font-semibold tracking-[0.14em] text-drive uppercase">
              About
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.35rem,5.8vw,2rem)] leading-[1.06] tracking-[-0.015em] md:text-[clamp(1.75rem,3.6vw,3rem)] md:leading-[1.04]">
              {COMPANY.fullName}
            </h2>
          </div>

          <div
            className="flex max-w-full flex-nowrap gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0"
            role="tablist"
            aria-label="About sections"
          >
            {ABOUT_TABS.map((tab) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "min-h-[44px] shrink-0 whitespace-nowrap rounded-full border px-4 text-xs font-semibold tracking-wide transition-colors md:min-h-[38px]",
                    selected
                      ? "border-drive bg-drive text-white"
                      : "border-sand-border bg-card text-muted hover:border-ink hover:text-ink",
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab panels */}
        <div key={activeTab} className="about-panel-in pt-8" role="tabpanel">
          {activeTab === "overview" && (
            <div>
              <div className="grid gap-x-14 gap-y-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-start">
                <div>
                  <h3 className="max-w-[22ch] font-display text-2xl leading-tight md:text-3xl">
                    Reliable, customized elevator solutions engineered for safety.
                  </h3>
                  <div className="mt-5 flex flex-wrap items-center gap-4">
                    <a href={routeHref("/contact")} className="doors">
                      Request a quote
                    </a>
                    <a
                      href={routeHref("/products")}
                      className="inline-flex min-h-[44px] items-center border-b-2 border-drive text-sm font-semibold text-drive transition-colors hover:text-ink"
                    >
                      Browse all products →
                    </a>
                  </div>
                </div>

                <div>
                  <p className="text-base leading-relaxed text-muted">
                    {ABOUT_SUMMARY}
                  </p>
                </div>
              </div>

              <dl className="mt-8 grid gap-4 rounded-[3px] border border-sand-border bg-card p-6 sm:grid-cols-2 lg:grid-cols-4">
                {COMPANY_FACTS.map((fact, idx) => (
                  <div
                    key={fact.label}
                    style={staggerStyle(idx)}
                    className="about-stagger-in"
                  >
                    <dt className="text-xs font-medium text-muted">{fact.label}</dt>
                    <dd className="mt-1 font-display text-base leading-snug text-ink">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          {activeTab === "vision" && (
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-drive uppercase">
                Vision &amp; Mission
              </p>
              <div className="mt-5 grid gap-6 md:grid-cols-2">
                <div
                  style={staggerStyle(0)}
                  className="about-stagger-in rounded-[3px] border border-sand-border border-t-2 border-t-turn bg-card p-6 md:p-8"
                >
                  <h3 className="font-display text-2xl leading-tight">Vision</h3>
                  <p className="mt-3 text-base leading-relaxed text-muted">
                    To become a trusted name in vertical transportation by delivering innovative, safe and reliable lifts.
                  </p>
                </div>
                <div
                  style={staggerStyle(1)}
                  className="about-stagger-in rounded-[3px] border border-sand-border border-t-2 border-t-drive bg-card p-6 md:p-8"
                >
                  <h3 className="font-display text-2xl leading-tight">Mission</h3>
                  <p className="mt-3 text-base leading-relaxed text-muted">
                    To provide dependable elevator products, installation, modernization and maintenance services.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === "why" && (
            <div>
              <div className="max-w-[60ch]">
                <p className="text-xs font-semibold tracking-[0.14em] text-drive uppercase">
                  Why us
                </p>
                <h3 className="mt-2 font-display text-2xl leading-tight md:text-3xl">
                  Diverse elevator portfolio, professional services and customized solutions.
                </h3>
              </div>
              <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {WHY_US.map((item, idx) => (
                  <li
                    key={item.title}
                    style={staggerStyle(idx)}
                    className="about-stagger-in rounded-[3px] border border-sand-border border-t-2 border-t-drive bg-card p-5"
                  >
                    <span className="font-mono text-xs text-drive">0{idx + 1}</span>
                    <h4 className="mt-2 font-display text-lg leading-tight">{item.title}</h4>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted">
                      {item.description}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {activeTab === "quality" && (
            <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
              <div className="overflow-hidden rounded-[3px] border border-sand-border bg-card">
                <img
                  src="/images/showcase/03w4YLJsA9WMiPf5cUjPw.webp"
                  alt="PDN Elevators Quality Assurance"
                  width={1920}
                  height={1280}
                  decoding="async"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
              <div style={staggerStyle(1)} className="about-stagger-in">
                <p className="text-xs font-semibold tracking-[0.14em] text-drive uppercase">
                  Quality Assurance
                </p>
                <h3 className="mt-2 font-display text-2xl leading-tight md:text-3xl">
                  Rigorous safety and performance standards
                </h3>
                <p className="mt-4 max-w-[52ch] text-base leading-relaxed text-muted">
                  Our quality assurance process ensures safe, reliable and high-performance elevator solutions through rigorous inspection and testing.
                </p>
              </div>
            </div>
          )}

          {activeTab === "industries" && (
            <div>
              <div className="max-w-[60ch]">
                <p className="text-xs font-semibold tracking-[0.14em] text-drive uppercase">
                  Industries We Serve
                </p>
                <h3 className="mt-2 font-display text-2xl leading-tight md:text-3xl">
                  Serving residential, commercial, healthcare and industrial sectors.
                </h3>
              </div>
              <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {INDUSTRIES.map((ind, idx) => (
                  <li
                    key={ind.name}
                    style={staggerStyle(idx)}
                    className="about-stagger-in rounded-[3px] border border-sand-border bg-card p-5"
                  >
                    <span className="font-mono text-xs text-drive">0{idx + 1}</span>
                    <h4 className="mt-2 font-display text-lg leading-tight">{ind.name}</h4>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted">
                      {ind.description}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {activeTab === "infra" && (
            <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
              <div style={staggerStyle(0)} className="about-stagger-in">
                <p className="text-xs font-semibold tracking-[0.14em] text-drive uppercase">
                  Infrastructure
                </p>
                <h3 className="mt-2 font-display text-2xl leading-tight md:text-3xl">
                  Modern facilities and skilled engineering team
                </h3>
                <p className="mt-4 max-w-[52ch] text-base leading-relaxed text-muted">
                  PDN Elevators is supported by modern facilities, skilled professionals and structured manufacturing systems in Chennai.
                </p>
              </div>
              <div className="overflow-hidden rounded-[3px] border border-sand-border bg-card">
                <img
                  src="/images/showcase/6kdd8nkl_MWr1bjbr_Oqk.webp"
                  alt="PDN Elevators office and infrastructure"
                  width={1200}
                  height={540}
                  decoding="async"
                  className="aspect-[16/9] w-full object-cover"
                />
              </div>
            </div>
          )}

          {activeTab === "rd" && (
            <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
              <div className="overflow-hidden rounded-[3px] border border-sand-border bg-card">
                <img
                  src="/images/showcase/cxFgAAArz10HYOCrDr2Mt.webp"
                  alt="PDN Elevators Research and Development"
                  width={1200}
                  height={540}
                  decoding="async"
                  className="aspect-[16/9] w-full object-cover"
                />
              </div>
              <div style={staggerStyle(1)} className="about-stagger-in">
                <p className="text-xs font-semibold tracking-[0.14em] text-drive uppercase">
                  R&amp;D
                </p>
                <h3 className="mt-2 font-display text-2xl leading-tight md:text-3xl">
                  Research &amp; Development
                </h3>
                <p className="mt-4 max-w-[52ch] text-base leading-relaxed text-muted">
                  Our R&amp;D focuses on developing safer, smarter, energy-efficient and reliable elevator solutions.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
