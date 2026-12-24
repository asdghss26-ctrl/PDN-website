import { useState } from "react";
import { routeHref } from "../lib/router";
import { cn } from "../utils/cn";

interface Props {
  overview?: string;
  tone?: "paper" | "nil";
}

const ABOUT_TABS = [
  { id: "about-overview", label: "Overview" },
  { id: "about-vision", label: "Vision & Mission" },
  { id: "about-why", label: "Why us" },
  { id: "about-industries", label: "Industries We Serve" },
] as const;

const WHY_US = [
  {
    title: "Diverse Elevator Portfolio",
    description:
      "Passenger, home, hospital, goods, industrial and panoramic lifts, plus platforms, dumbwaiters and lift doors.",
  },
  {
    title: "Customized Solutions",
    description:
      "Options can be selected according to building type and travel requirements. Options vary by model.",
  },
  {
    title: "Installation and Modernisation",
    description:
      "Installation for new lifts and modernisation of existing lift systems.",
  },
  {
    title: "Material Choices",
    description:
      "Cabin and door options include glass, stainless steel and mild steel.",
  },
];

const INDUSTRIES = [
  {
    name: "Residential Buildings",
    description:
      "Home elevators, residential passenger lifts, glass lifts and compact vertical mobility solutions for residences.",
  },
  {
    name: "Commercial Buildings",
    description:
      "Passenger and automatic elevator systems for offices, commercial establishments and business facilities.",
  },
  {
    name: "Industrial Buildings",
    description:
      "Elevator solutions for factories, including goods and passenger lifts.",
  },
  {
    name: "Warehouses & Logistics Facilities",
    description:
      "Lift solutions for warehouses and logistics facilities, including goods lifts and platforms.",
  },
];

/** Readable on both paper and nil backgrounds without dropping below WCAG AA. */
const eyebrow = (tone: Props["tone"]) =>
  cn(
    "text-xs font-semibold tracking-[0.14em] uppercase",
    tone === "nil" ? "text-door" : "text-drive",
  );

export function About({ overview, tone = "paper" }: Props) {
  const [activeTab, setActiveTab] = useState<string>(ABOUT_TABS[0].id);

  const jumpTo = (id: string) => {
    setActiveTab(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="about"
      data-tone={tone}
      className={cn(
        "border-t border-ink/15 px-5 pb-20 text-ink md:px-12 md:pb-24",
        tone === "nil" ? "bg-nil pt-20 md:pt-24" : "bg-paper pt-28 md:pt-36",
      )}
    >
      <div className="mx-auto max-w-[1500px]">
        {/* Section jump bar */}
        <div
          className="flex flex-wrap gap-2 border-b border-ink/15 pb-6"
          role="navigation"
          aria-label="About sections"
        >
          {ABOUT_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => jumpTo(tab.id)}
              className={cn(
                "min-h-[44px] rounded-[3px] border px-4 text-xs font-semibold tracking-wide transition-colors",
                activeTab === tab.id
                  ? "border-ink bg-ink text-paper"
                  : "border-ink/20 bg-paper/60 text-ink/80 hover:border-ink hover:text-ink",
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* 1. Overview */}
        <div id="about-overview" className="scroll-mt-24 pt-12">
          <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-start">
            <div>
              <p className={eyebrow(tone)}>Overview</p>
              <h2 className="mt-3 max-w-[20ch] font-display text-[clamp(1.75rem,3.2vw,2.75rem)] leading-[1.06] tracking-[-0.015em]">
                Passenger and goods lifts made in Chennai, with options that vary by model.
              </h2>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <a href={routeHref("/contact")} className="doors">
                  Request a quote
                </a>
                <a
                  href={routeHref("/products")}
                  className="inline-flex min-h-[44px] items-center border-b-2 border-ink/30 text-sm font-semibold text-ink transition-colors hover:border-ink"
                >
                  Browse all products
                </a>
              </div>
            </div>

            <p className="text-[1.02rem] leading-relaxed text-ink/85">
              {overview ??
                "PDN Elevators & Engineering Services is based in Chennai, Tamil Nadu, India. We manufacture passenger and goods lifts for homeowners and operators of hotels, hospitals, offices, shops, factories and warehouses. New installations, maintenance and modernisation are available. Options vary by model and pricing is by quotation on request."}
            </p>
          </div>
        </div>

        {/* 2. Vision & Mission */}
        <div id="about-vision" className="mt-16 scroll-mt-24 border-t border-ink/15 pt-12">
          <p className={eyebrow(tone)}>Vision &amp; Mission</p>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div className="rounded-[3px] border border-ink/20 bg-paper/75 p-6 md:p-8">
              <h3 className="font-display text-2xl leading-tight">Vision</h3>
              <p className="mt-3 text-base leading-relaxed text-ink/85">
                To be a dependable lift manufacturer and service provider for the buildings we serve.
              </p>
            </div>
            <div className="rounded-[3px] border border-ink/20 bg-paper/75 p-6 md:p-8">
              <h3 className="font-display text-2xl leading-tight">Mission</h3>
              <p className="mt-3 text-base leading-relaxed text-ink/85">
                To supply, install, maintain and modernise passenger and goods lifts, with options chosen for each building.
              </p>
            </div>
          </div>
        </div>

        {/* 3. Why Us */}
        <div id="about-why" className="mt-16 scroll-mt-24 border-t border-ink/15 pt-12">
          <div className="max-w-[60ch]">
            <p className={eyebrow(tone)}>Why us</p>
            <h3 className="mt-2 font-display text-2xl leading-tight md:text-3xl">
              A range of lift types, material options and installation services.
            </h3>
          </div>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_US.map((item) => (
              <li
                key={item.title}
                className="rounded-[3px] border border-ink/20 border-t-2 border-t-door bg-paper/75 p-5"
              >
                <h4 className="font-display text-lg leading-tight">{item.title}</h4>
                <p className="mt-2.5 text-sm leading-relaxed text-ink/80">
                  {item.description}
                </p>
              </li>
            ))}
          </ul>
        </div>

        {/* 4. Industries We Serve */}
        <div id="about-industries" className="mt-16 scroll-mt-24 border-t border-ink/15 pt-12">
          <div className="max-w-[60ch]">
            <p className={eyebrow(tone)}>Industries We Serve</p>
            <h3 className="mt-2 font-display text-2xl leading-tight md:text-3xl">
              Residential, commercial, industrial and logistics buildings.
            </h3>
          </div>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {INDUSTRIES.map((ind) => (
              <li
                key={ind.name}
                className="rounded-[3px] border border-ink/20 bg-paper/75 p-5"
              >
                <h4 className="font-display text-lg leading-tight">{ind.name}</h4>
                <p className="mt-2.5 text-sm leading-relaxed text-ink/80">
                  {ind.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
