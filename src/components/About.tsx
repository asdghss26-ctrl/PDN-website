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
  { label: "Verification Status", value: "Registered Business" },
  { label: "Legal Status", value: "Registered Business" },
  { label: "Legal Owner", value: COMPANY.proprietor },
  { label: "Year of Establishment", value: "2019" },
  { label: "No. of Employees", value: "26–50" },
  { label: "Registered Office Size", value: "7000 sq.ft" },
  { label: "Business Type", value: "Manufacturer" },
  { label: "Annual Turnover", value: "₹5 Crore – ₹10 Crore" },
];

const WHY_US = [
  {
    title: "Diverse Elevator Portfolio",
    description:
      "From passenger and residential lifts to hospital, goods, hydraulic, and capsule.",
  },
  {
    title: "Customized Solutions",
    description:
      "Elevator configurations can be selected according to building type, and travel requirements.",
  },
  {
    title: "Professional Installation",
    description:
      "We provide elevator installation services to support smooth project execution and dependable system.",
  },
  {
    title: "Quality-Focused Products",
    description:
      "Our elevator range includes stainless steel and glass-finished solutions designed.",
  },
];

const INDUSTRIES = [
  {
    name: "Residential Buildings",
    description:
      "Home elevators, residential passenger lifts, glass lifts, and compact vertical mobility solutions for modern residences.",
  },
  {
    name: "Commercial Buildings",
    description:
      "Passenger and automatic elevator systems designed for offices, commercial establishments, and business facilities.",
  },
  {
    name: "Industrial Buildings",
    description:
      "Industrial elevator solutions for factories, ensuring safe, reliable, and efficient vertical transportation.",
  },
  {
    name: "Warehouses & Logistics Facilities",
    description:
      "Safe, reliable elevator solutions for warehouses and logistics facilities, enabling smooth movement of goods and people.",
  },
];

const OLD_OVERVIEW =
  "PDN Elevators & Engineering Services is an established elevator solutions provider offering a comprehensive range of passenger, residential, commercial, hospital, industrial, goods, hydraulic, capsule, and automatic elevator systems. Established in 2016, the company focuses on delivering quality elevator products and services tailored to diverse building requirements. Its portfolio includes stainless steel elevators, glass passenger elevators, residential lifts, MRL elevators, hydraulic lifts, goods-cum-passenger elevators, dumbwaiters, and specialized vertical transportation solutions. With a strong emphasis on customer satisfaction, quality products, professional installation, modernization, and maintenance support, PDN Elevators aims to provide dependable vertical mobility solutions for residential, commercial, healthcare, hospitality, and industrial environments.";

const staggerStyle = (index: number) => ({ "--i": index }) as CSSProperties;

export function About({ overview, tone = "paper" }: Props) {
  const [activeTab, setActiveTab] = useState<AboutTabId>("overview");

  return (
    <section
      id="about"
      data-tone={tone}
      className={cn(
        "min-h-[calc(100svh-10rem)] border-t border-ink/15 px-5 pb-16 text-ink md:px-12 md:pb-20",
        tone === "nil" ? "bg-nil pt-20 md:pt-24" : "bg-paper pt-24 md:pt-28",
      )}
    >
      <div className="mx-auto max-w-[1500px]">
        {/* Interactive tab bar — switch sections in place with smooth transitions */}
        <div
          className="flex flex-wrap items-center justify-between gap-4 border-b border-ink/15 pb-5"
          role="tablist"
          aria-label="About sections"
        >
          <div className="flex flex-wrap gap-2">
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
                    "min-h-[38px] rounded-full border px-4 text-xs font-semibold tracking-wide transition-all duration-200 active:scale-[0.97]",
                    selected
                      ? "border-ink bg-ink text-paper shadow-sm"
                      : "border-ink/20 bg-paper/70 text-ink/80 hover:-translate-y-0.5 hover:border-ink hover:text-ink",
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
          <a
            href={routeHref("/contact")}
            className="text-xs font-semibold text-door underline decoration-door/40 underline-offset-4 transition-colors hover:text-ink"
          >
            Request a quote →
          </a>
        </div>

        {/* Animated tab panel */}
        <div key={activeTab} className="about-panel-in pt-8" role="tabpanel">
          {activeTab === "overview" && (
            <div>
              <div className="grid gap-x-14 gap-y-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-start">
                <div>
                  <p className="text-xs font-semibold tracking-[0.14em] text-drive uppercase">
                    Overview
                  </p>
                  <h2 className="mt-2 max-w-[20ch] font-display text-[clamp(1.65rem,3vw,2.5rem)] leading-[1.06] tracking-[-0.015em]">
                    PDN Elevators delivers reliable, customized elevator solutions engineered for safety.
                  </h2>
                  <div className="mt-5 flex flex-wrap items-center gap-4">
                    <a href={routeHref("/contact")} className="doors">
                      Request a quote
                    </a>
                    <a
                      href={routeHref("/products")}
                      className="inline-flex min-h-[44px] items-center border-b-2 border-ink/30 text-sm font-semibold text-ink transition-colors hover:border-ink"
                    >
                      Browse all products →
                    </a>
                  </div>
                </div>

                <div>
                  <p className="text-[0.98rem] leading-relaxed text-ink/85">
                    {OLD_OVERVIEW}
                  </p>
                  {overview && overview !== OLD_OVERVIEW && (
                    <p className="mt-3 text-sm leading-relaxed text-ink/75">{overview}</p>
                  )}
                </div>
              </div>

              <dl className="mt-8 grid gap-4 rounded-[3px] border border-ink/20 bg-paper/80 p-5 sm:grid-cols-2 lg:grid-cols-4">
                {COMPANY_FACTS.map((fact, idx) => (
                  <div
                    key={fact.label}
                    style={staggerStyle(idx)}
                    className="about-stagger-in rounded-[2px] p-2 transition-colors hover:bg-nil/45"
                  >
                    <dt className="text-xs font-medium text-ink/65">{fact.label}</dt>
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
                  className="about-stagger-in rounded-[3px] border border-ink/20 border-t-2 border-t-turn bg-paper/80 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-ink hover:shadow-md md:p-8"
                >
                  <h3 className="font-display text-2xl leading-tight">Vision</h3>
                  <p className="mt-3 text-base leading-relaxed text-ink/85">
                    To become a trusted name in vertical transportation by delivering innovative, safe, and reliable.
                  </p>
                </div>
                <div
                  style={staggerStyle(1)}
                  className="about-stagger-in rounded-[3px] border border-ink/20 border-t-2 border-t-door bg-paper/80 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-ink hover:shadow-md md:p-8"
                >
                  <h3 className="font-display text-2xl leading-tight">Mission</h3>
                  <p className="mt-3 text-base leading-relaxed text-ink/85">
                    To provide dependable elevator products, installation, modernization, and maintenance services.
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
                <h2 className="mt-2 font-display text-2xl leading-tight md:text-3xl">
                  PDN Elevators combines a diverse elevator portfolio, professional services, and customized solutions.
                </h2>
              </div>
              <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {WHY_US.map((item, idx) => (
                  <li
                    key={item.title}
                    style={staggerStyle(idx)}
                    className="about-stagger-in rounded-[3px] border border-ink/20 border-t-2 border-t-door bg-paper/80 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-ink hover:shadow-md"
                  >
                    <span className="font-mono text-xs text-door/80">0{idx + 1}</span>
                    <h3 className="mt-2 font-display text-lg leading-tight">{item.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink/80">
                      {item.description}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {activeTab === "quality" && (
            <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
              <div className="group overflow-hidden rounded-[3px] border border-ink/15 bg-ink/5">
                <img
                  src="/images/showcase/03w4YLJsA9WMiPf5cUjPw.webp"
                  alt="PDN Elevators Quality Assurance"
                  width={1920}
                  height={1280}
                  decoding="async"
                  className="aspect-[16/10] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div style={staggerStyle(1)} className="about-stagger-in">
                <p className="text-xs font-semibold tracking-[0.14em] text-drive uppercase">
                  Quality Assurance
                </p>
                <h2 className="mt-2 font-display text-2xl leading-tight md:text-3xl">
                  Rigorous safety and performance standards
                </h2>
                <p className="mt-4 max-w-[52ch] text-base leading-relaxed text-ink/85">
                  Our quality assurance process ensures safe, reliable, and high-performance elevator solutions through rigorous quality.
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
                <h2 className="mt-2 font-display text-2xl leading-tight md:text-3xl">
                  We serve diverse sectors, including residential, commercial, healthcare, and hospitality.
                </h2>
              </div>
              <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {INDUSTRIES.map((ind, idx) => (
                  <li
                    key={ind.name}
                    style={staggerStyle(idx)}
                    className="about-stagger-in rounded-[3px] border border-ink/20 bg-paper/80 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-ink hover:shadow-md"
                  >
                    <span className="font-mono text-xs text-drive">0{idx + 1}</span>
                    <h3 className="mt-2 font-display text-lg leading-tight">{ind.name}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink/80">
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
                <h2 className="mt-2 font-display text-2xl leading-tight md:text-3xl">
                  Modern facilities and skilled engineering team
                </h2>
                <p className="mt-4 max-w-[52ch] text-base leading-relaxed text-ink/85">
                  PDN Elevators is supported by modern facilities, skilled professionals, and advanced systems for efficient elevator.
                </p>
                <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-ink/15 pt-5">
                  <div>
                    <dt className="text-xs font-medium text-ink/65">No. of Employees</dt>
                    <dd className="mt-1 font-display text-lg">26–50</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-ink/65">Registered Office Size</dt>
                    <dd className="mt-1 font-display text-lg">7000 sq.ft</dd>
                  </div>
                </dl>
              </div>
              <div className="group overflow-hidden rounded-[3px] border border-ink/15 bg-ink/5">
                <img
                  src="/images/showcase/6kdd8nkl_MWr1bjbr_Oqk.webp"
                  alt="PDN Elevators office and infrastructure"
                  width={1200}
                  height={540}
                  decoding="async"
                  className="aspect-[16/9] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>
            </div>
          )}

          {activeTab === "rd" && (
            <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
              <div className="group overflow-hidden rounded-[3px] border border-ink/15 bg-ink/5">
                <img
                  src="/images/showcase/cxFgAAArz10HYOCrDr2Mt.webp"
                  alt="PDN Elevators Research and Development"
                  width={1200}
                  height={540}
                  decoding="async"
                  className="aspect-[16/9] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div style={staggerStyle(1)} className="about-stagger-in">
                <p className="text-xs font-semibold tracking-[0.14em] text-drive uppercase">
                  R&amp;D
                </p>
                <h2 className="mt-2 font-display text-2xl leading-tight md:text-3xl">
                  Research &amp; Development
                </h2>
                <p className="mt-4 max-w-[52ch] text-base leading-relaxed text-ink/85">
                  Our R&amp;D focuses on developing safer, smarter, energy-efficient, and reliable elevator solutions.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
