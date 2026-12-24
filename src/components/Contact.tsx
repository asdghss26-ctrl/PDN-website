import { useState, type CSSProperties, type FocusEvent, type FormEvent } from "react";
import { COMPANY } from "../content";
import { planText, resolvePlan, type Plan } from "../lib/plan";

type Field = "name" | "phone" | "email";
type Errors = Partial<Record<Field, string>>;
type Touched = Partial<Record<Field, boolean>>;

function validateField(field: Field, raw: string): string | undefined {
  const value = raw.trim();
  if (field === "name" && !value) return "Enter your name.";
  if (field === "phone" && value.replace(/\D/g, "").length < 7) {
    return "Enter a valid phone number with at least 7 digits.";
  }
  if (field === "email" && !/^\S+@\S+\.\S+$/.test(value)) {
    return "Enter an email address like name@example.com.";
  }
  return undefined;
}

export function Contact({ plan }: { plan: Plan }) {
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Touched>({});
  const [sent, setSent] = useState(false);
  const { title, size } = resolvePlan(plan);

  function handleBlur(e: FocusEvent<HTMLInputElement>) {
    const name = e.target.name as Field;
    if (name !== "name" && name !== "phone" && name !== "email") return;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validateField(name, e.target.value) }));
  }

  function handleChange(field: Field, value: string) {
    if (!touched[field]) return;
    setErrors((prev) => ({ ...prev, [field]: validateField(field, value) }));
  }

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const value = (key: string) => String(data.get(key) ?? "").trim();

    const next: Errors = {
      name: validateField("name", value("name")),
      phone: validateField("phone", value("phone")),
      email: validateField("email", value("email")),
    };
    setTouched({ name: true, phone: true, email: true });
    setErrors(next);

    const firstInvalid = (["name", "phone", "email"] as Field[]).find((k) => next[k]);
    if (firstInvalid) {
      form.querySelector<HTMLInputElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    const lines = [
      `Enquiry: ${title} (${plan.floors} stops)`,
      value("message") ? `Project details:\n${value("message")}` : "",
      data.get("attach") ? `Planned specifications:\n${planText(plan)}` : "",
      [
        `Name: ${value("name")}`,
        `Phone: ${value("phone")}`,
        `Email: ${value("email")}`,
        value("city") ? `Location: ${value("city")}` : "",
      ]
        .filter(Boolean)
        .join("\n"),
    ].filter(Boolean);

    const subject = `Quote request: ${title} (${plan.floors} stops) — ${value("name")}`;
    window.location.href = `mailto:${COMPANY.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n\n"))}`;
    setSent(true);
  }

  return (
    <section
      id="contact"
      data-tone="door"
      className="min-h-[calc(100svh-10rem)] bg-door px-5 pb-20 pt-28 text-pale md:px-12 md:pb-28 md:pt-36"
    >
      <div className="mx-auto grid max-w-[1500px] gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div>
          <p className="text-xs font-semibold tracking-[0.14em] text-turn uppercase">
            Contact &amp; quotes
          </p>
          <h2 className="mt-3 max-w-[13ch] font-display text-[clamp(2rem,4.2vw,3.75rem)] leading-[1.02] tracking-[-0.015em]">
            Talk to our engineers
          </h2>
          <p className="mt-5 max-w-[40ch] text-pale/85">
            New shaft, villa retrofit or existing lift modernisation — share your floor count and location for a site survey and written quotation.
          </p>

          <dl className="mt-9 space-y-6 border-t border-pale/20 pt-7">
            <div>
              <dt className="text-xs font-semibold tracking-[0.12em] text-turn uppercase">
                Direct line
              </dt>
              <dd className="mt-1.5">
                <a
                  href={COMPANY.phoneLink}
                  className="font-display text-[clamp(1.35rem,2.2vw,1.9rem)] leading-none tabular-nums underline decoration-turn decoration-[3px] underline-offset-8 hover:decoration-current"
                >
                  {COMPANY.phone}
                </a>
                <span className="mt-2 block text-sm tabular-nums text-pale/75">
                  Alt:{" "}
                  <a href={COMPANY.altPhoneLink} className="underline underline-offset-2 hover:text-pale">
                    {COMPANY.altPhone}
                  </a>
                </span>
              </dd>
            </div>

            <div>
              <dt className="text-xs font-semibold tracking-[0.12em] text-turn uppercase">
                Email
              </dt>
              <dd className="mt-1">
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="text-base font-medium underline decoration-1 underline-offset-4 hover:decoration-2"
                >
                  {COMPANY.email}
                </a>
              </dd>
            </div>

            <div>
              <dt className="text-xs font-semibold tracking-[0.12em] text-turn uppercase">
                Works &amp; office
              </dt>
              <dd className="mt-1 text-sm leading-relaxed text-pale/85">
                {COMPANY.address.line1}, {COMPANY.address.line2}
                <br />
                {COMPANY.address.city}
                <br />
                <span className="mt-2 block text-pale/75">
                  <strong className="font-semibold text-pale/90">{COMPANY.branch.label}:</strong>{" "}
                  {COMPANY.branch.line1}, {COMPANY.branch.line2}, {COMPANY.branch.city}
                </span>
                <span className="mt-2 block text-pale/65">{COMPANY.proprietor} · GSTIN {COMPANY.gstin}</span>
              </dd>
            </div>
          </dl>

          <p className="mt-8 max-w-[38ch] border-l-[3px] border-[#ff8b70] pl-4 text-sm leading-relaxed text-pale/85">
            <strong className="font-semibold text-white">24/7 breakdown or rescue:</strong> call{" "}
            <a href={COMPANY.phoneLink} className="font-semibold text-turn underline underline-offset-2">
              {COMPANY.phone}
            </a>{" "}
            for immediate dispatch.
          </p>
        </div>

        <form onSubmit={submit} noValidate className="grid content-start gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className="mb-2 block text-sm font-semibold">
              Name <span className="text-turn" aria-hidden="true">*</span>
            </label>
            <input
              id="name"
              name="name"
              required
              autoComplete="name"
              className="field"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "name-error" : undefined}
              onBlur={handleBlur}
              onChange={(e) => handleChange("name", e.target.value)}
            />
            {errors.name && (
              <p id="name-error" className="mt-2 text-sm text-[#ffb3a1]">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="phone" className="mb-2 block text-sm font-semibold">
              Phone <span className="text-turn" aria-hidden="true">*</span>
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              required
              autoComplete="tel"
              className="field"
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "phone-error" : undefined}
              onBlur={handleBlur}
              onChange={(e) => handleChange("phone", e.target.value)}
            />
            {errors.phone && (
              <p id="phone-error" className="mt-2 text-sm text-[#ffb3a1]">
                {errors.phone}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="email" className="mb-2 block text-sm font-semibold">
              Email <span className="text-turn" aria-hidden="true">*</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              className="field"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined}
              onBlur={handleBlur}
              onChange={(e) => handleChange("email", e.target.value)}
            />
            {errors.email && (
              <p id="email-error" className="mt-2 text-sm text-[#ffb3a1]">
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="city" className="mb-2 block text-sm font-semibold">
              City
            </label>
            <input
              id="city"
              name="city"
              autoComplete="address-level2"
              className="field"
              placeholder="Chennai, Tamil Nadu"
            />
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="message" className="mb-2 block text-sm font-semibold">
              Project details
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              className="field resize-y placeholder:text-pale/55"
              placeholder="Building type, floor count, MRL / hydraulic preference, or shaft constraints..."
            />
          </div>

          <label className="flex items-start gap-3 rounded-[3px] border border-pale/15 bg-night/30 p-4 sm:col-span-2">
            <input
              type="checkbox"
              name="attach"
              defaultChecked
              className="mt-0.5 size-5 shrink-0 accent-turn"
            />
            <span>
              <span className="block text-sm font-semibold">Include planned lift specs</span>
              <span className="block text-sm tabular-nums text-pale/75">
                {title[0].toUpperCase() + title.slice(1)}, {plan.floors} stops, shaft{" "}
                {size.shaft[0]} × {size.shaft[1]} mm.{" "}
                <a href="#/planner" className="text-turn underline underline-offset-4">
                  Edit in planner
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
              Send quote request
            </button>
            <p role="status" className="mt-4 min-h-[2.8em] max-w-[52ch] text-sm text-pale/80">
              {sent
                ? `Your email app is open with your specs addressed to ${COMPANY.email}. Prefer a call? Dial ${COMPANY.phone}.`
                : `We usually reply within one business day. Direct line: ${COMPANY.phone}.`}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
