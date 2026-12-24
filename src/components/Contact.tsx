import { useState, type CSSProperties, type FormEvent } from "react";
import { COMPANY } from "../content";
import { planText, resolvePlan, type Plan } from "../lib/plan";

type Errors = Partial<Record<"name" | "email" | "phone", string>>;

export function Contact({ plan }: { plan: Plan }) {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const { title, size } = resolvePlan(plan);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const value = (key: string) => String(data.get(key) ?? "").trim();
    const next: Errors = {};
    if (!value("name")) next.name = "Please enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(value("email"))) next.email = "Please enter a valid email address.";
    if (!value("phone")) next.phone = "Please enter your phone/mobile number for site evaluation.";
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) {
      form.querySelector<HTMLInputElement>(`[name="${first}"]`)?.focus();
      return;
    }
    const lines = [
      `Enquiry for: ${title}`,
      `Floors: ${plan.floors}`,
      value("message") ? `Client Requirement:\n${value("message")}` : "",
      data.get("attach") ? `Calculated Lift Specifications:\n${planText(plan)}` : "",
      `Contact Details:`,
      `Name: ${value("name")}`,
      `Phone: ${value("phone")}`,
      `Email: ${value("email")}`,
      `City: ${value("city") || "Not specified"}`,
    ].filter(Boolean);
    const subject = `Quote Request: ${title} (${plan.floors} Stops) - ${value("name")}`;
    window.location.href = `mailto:${COMPANY.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n\n"))}`;
    setSent(true);
  }

  return (
    <section id="contact" data-tone="door" className="bg-door px-5 pb-20 pt-24 text-pale md:px-12 md:pb-28 md:pt-32">
      <div className="mx-auto grid max-w-[1500px] gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div>
          <span className="inline-block rounded-[3px] bg-pale/15 px-3 py-1 text-xs font-semibold tracking-wider text-turn uppercase">
            Official Inquiry & Quotation
          </span>
          <h2 className="mt-4 max-w-[14ch] font-display text-[clamp(2rem,4.2vw,3.75rem)] leading-[1.02] tracking-[-0.015em]">
            Connect with PDN Engineering
          </h2>
          <p className="mt-5 max-w-[42ch] text-pale/90">
            Planning a new elevator shaft, modernizing an existing lift, or installing a residential villa elevator? Our Chennai engineering team provides comprehensive site audits and instant price estimates.
          </p>

          <div className="mt-8 space-y-4 rounded-[4px] border border-pale/20 bg-night/30 p-5">
            <div>
              <span className="text-xs tracking-wider text-turn uppercase font-semibold">Managing Director</span>
              <p className="font-display text-lg text-pale">{COMPANY.proprietor}</p>
            </div>
            <div>
              <span className="text-xs tracking-wider text-turn uppercase font-semibold">Direct Phone / Call Response 79%</span>
              <p className="mt-1">
                <a
                  href={COMPANY.phoneLink}
                  className="font-display text-[clamp(1.4rem,2.2vw,1.9rem)] leading-none underline decoration-turn decoration-[3px] underline-offset-8 hover:decoration-current"
                >
                  {COMPANY.phone}
                </a>
              </p>
              <p className="mt-2 text-sm text-pale/80">
                Alt: <a href={COMPANY.altPhoneLink} className="underline">{COMPANY.altPhone}</a>
              </p>
            </div>
            <div>
              <span className="text-xs tracking-wider text-turn uppercase font-semibold">Official Email</span>
              <p className="mt-1">
                <a href={`mailto:${COMPANY.email}`} className="font-medium underline decoration-1 underline-offset-4 hover:decoration-2">
                  {COMPANY.email}
                </a>
              </p>
            </div>
            <div className="border-t border-pale/15 pt-3 text-sm text-pale/80">
              <p className="font-semibold text-pale">{COMPANY.fullName}</p>
              <p>{COMPANY.address.line1}, {COMPANY.address.line2}</p>
              <p>{COMPANY.address.city}</p>
              <p className="mt-1 text-xs text-turn font-semibold">GSTIN: {COMPANY.gstin}</p>
            </div>
          </div>

          <p className="mt-6 max-w-[38ch] border-l-4 border-[#ff7d62] pl-4 text-sm text-pale/90">
            <strong className="font-semibold text-white">Emergency Lift Breakdown / Rescue:</strong> Please dial <a href={COMPANY.phoneLink} className="underline font-bold text-turn">{COMPANY.phone}</a> immediately for dispatch.
          </p>
        </div>

        <form onSubmit={submit} noValidate className="grid content-start gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className="mb-2 block font-semibold">
              Full Name <span className="text-turn">*</span>
            </label>
            <input
              id="name"
              name="name"
              autoComplete="name"
              className="field"
              placeholder="e.g., Rajesh Kumar"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "name-error" : undefined}
            />
            {errors.name && (
              <p id="name-error" className="mt-2 text-sm text-[#ffb3a1]">
                {errors.name}
              </p>
            )}
          </div>
          <div>
            <label htmlFor="phone" className="mb-2 block font-semibold">
              Phone / Mobile <span className="text-turn">*</span>
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              className="field"
              placeholder="e.g., +91 98765 43210"
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "phone-error" : undefined}
            />
            {errors.phone && (
              <p id="phone-error" className="mt-2 text-sm text-[#ffb3a1]">
                {errors.phone}
              </p>
            )}
          </div>
          <div>
            <label htmlFor="email" className="mb-2 block font-semibold">
              Email Address <span className="text-turn">*</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              className="field"
              placeholder="e.g., rajesh@company.com"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined}
            />
            {errors.email && (
              <p id="email-error" className="mt-2 text-sm text-[#ffb3a1]">
                {errors.email}
              </p>
            )}
          </div>
          <div>
            <label htmlFor="city" className="mb-2 block font-semibold">
              City / State
            </label>
            <input
              id="city"
              name="city"
              className="field"
              placeholder="e.g., Chennai, Tamil Nadu"
            />
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="message" className="mb-2 block font-semibold">
              Project & Building Details
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              className="field resize-y placeholder:text-pale/70"
              placeholder="Describe your building (commercial, residential, hospital, factory), number of floors, machine room preference (MRL / Geared / Hydraulic), or site constraints..."
            />
          </div>

          <label className="flex items-start gap-3 rounded-[3px] bg-night/35 p-4 sm:col-span-2">
            <input type="checkbox" name="attach" defaultChecked className="mt-1 size-5 shrink-0 accent-turn" />
            <span>
              <span className="block font-semibold">Attach planned lift configuration</span>
              <span className="block text-sm text-pale/80">
                {title[0].toUpperCase() + title.slice(1)}, {plan.floors} floors, civil shaft {size.shaft[0]} ×{" "}
                {size.shaft[1]} mm.{" "}
                <a href="#plan" className="underline underline-offset-4 text-turn">
                  Modify specs
                </a>
              </span>
            </span>
          </label>

          <div className="sm:col-span-2">
            <button
              type="submit"
              className="doors w-full sm:w-auto"
              style={{ "--panel": "var(--color-pale)", "--label": "var(--color-ink)" } as CSSProperties}
            >
              Request Official Quotation
            </button>
            <p role="status" className="mt-4 min-h-[3em] max-w-[54ch] text-sm text-pale/85">
              {sent
                ? `Your email client has been opened with your inquiry formatted for PDN Elevators. Simply hit send or connect directly on ${COMPANY.phone}.`
                : `We usually reply within 24 hours. You can also reach PDN Elevators & Engineering Services directly at ${COMPANY.phone} or ${COMPANY.email}.`}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
