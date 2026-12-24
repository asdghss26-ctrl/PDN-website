import { COMPANY, FAQS } from "../content";
import { ENQUIRY_FORM } from "../lib/sections";
import { ContactForm } from "./ContactForm";

export function Contact() {
  return (
    <section
      id="contact"
      data-tone="door"
      className="min-h-[calc(100svh-10rem)] bg-door px-5 pb-20 pt-28 text-pale md:px-12 md:pb-28 md:pt-36"
    >
      <div className="mx-auto max-w-[1500px]">
        <p className="text-xs font-semibold tracking-[0.14em] text-turn uppercase">
          Contact &amp; quotations
        </p>
        <h2 className="mt-3 max-w-[14ch] font-display text-[clamp(2rem,4.2vw,3.75rem)] leading-[1.02] tracking-[-0.015em]">
          Quotation on request
        </h2>

        <div className="mt-10 grid gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <dl className="space-y-6 border-t border-pale/25 pt-7">
            <div>
              <dt className="text-xs font-semibold tracking-[0.12em] text-turn uppercase">
                Based in
              </dt>
              <dd className="mt-1.5 font-display text-[clamp(1.35rem,2.2vw,1.9rem)] leading-none">
                {COMPANY.city}
              </dd>
              <p className="mt-2 text-sm text-pale/80">
                Tamil Nadu {COMPANY.pincode}, India
              </p>
            </div>

            <div>
              <dt className="text-xs font-semibold tracking-[0.12em] text-turn uppercase">
                Phone &amp; Email
              </dt>
              <dd className="mt-1 space-y-1 text-base font-medium">
                <a
                  href={`tel:${COMPANY.phone.replace(/\s+/g, "")}`}
                  className="block underline decoration-pale/30 underline-offset-4 hover:text-turn"
                >
                  {COMPANY.phone}
                </a>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="block text-sm underline decoration-pale/30 underline-offset-4 hover:text-turn"
                >
                  {COMPANY.email}
                </a>
              </dd>
            </div>

            <div>
              <dt className="text-xs font-semibold tracking-[0.12em] text-turn uppercase">
                Owner
              </dt>
              <dd className="mt-1 text-base font-medium">{COMPANY.proprietor}</dd>
            </div>

            <div>
              <dt className="text-xs font-semibold tracking-[0.12em] text-turn uppercase">
                Maintenance
              </dt>
              <dd className="mt-1 text-sm leading-relaxed text-pale/90">
                {COMPANY.maintenanceStates}
              </dd>
            </div>

            <div>
              <dt className="text-xs font-semibold tracking-[0.12em] text-turn uppercase">
                Pricing
              </dt>
              <dd className="mt-1 text-sm leading-relaxed text-pale/90">
                {COMPANY.pricing}. Options vary by model.
              </dd>
            </div>
          </dl>

          <div className="border border-pale/25 bg-night/35 p-6 md:p-8">
            {ENQUIRY_FORM ? (
              <>
                <h3 className="font-display text-2xl leading-tight md:text-3xl">
                  Request a quotation
                </h3>
                <p className="mt-3 max-w-[52ch] text-sm leading-relaxed text-pale/80">
                  Share the building type, the lift use and whether you need a new installation, maintenance or modernisation.
                </p>
                <div className="mt-7">
                  <ContactForm config={ENQUIRY_FORM} />
                </div>
              </>
            ) : (
              <>
                <p className="text-xs font-semibold tracking-[0.14em] text-turn uppercase">
                  Before requesting a quote
                </p>
                <h3 className="mt-3 font-display text-2xl leading-tight md:text-3xl">
                  What to tell us about your lift
                </h3>
                <p className="mt-4 max-w-[52ch] text-sm leading-relaxed text-pale/85">
                  Pricing is by quotation on request. Share the building type, the lift use and whether you need a new installation, maintenance or modernisation.
                </p>
                <ul className="mt-6 grid gap-5 border-t border-pale/20 pt-6 sm:grid-cols-2">
                  <li>
                    <h4 className="text-xs font-semibold tracking-[0.12em] text-turn uppercase">
                      Building type
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-pale/80">
                      Homes and villas, hotels, hospitals, offices, shops, factories and warehouses.
                    </p>
                  </li>
                  <li>
                    <h4 className="text-xs font-semibold tracking-[0.12em] text-turn uppercase">
                      Lift use
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-pale/80">
                      Passenger, home, hospital, goods, industrial and panoramic lifts, plus platforms, dumbwaiters and lift doors.
                    </p>
                  </li>
                  <li>
                    <h4 className="text-xs font-semibold tracking-[0.12em] text-turn uppercase">
                      Service
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-pale/80">
                      New installation, maintenance of existing systems, or modernisation of older lifts.
                    </p>
                  </li>
                  <li>
                    <h4 className="text-xs font-semibold tracking-[0.12em] text-turn uppercase">
                      Systems and finishes
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-pale/80">
                      Hydraulic or AC traction drives, machine room or MRL, manual or automatic doors, and glass, stainless steel or mild steel. Options vary by model.
                    </p>
                  </li>
                </ul>
                <p className="mt-6 border-t border-pale/20 pt-5 text-sm text-pale/80">
                  Online enquiry submission is not available yet. Once PDN provides an approved enquiry destination, a form will be added here.
                </p>
              </>
            )}
          </div>
        </div>

        <div className="mt-16 border-t border-pale/20 pt-10">
          <h3 className="text-xs font-semibold tracking-[0.14em] text-turn uppercase">
            Common questions
          </h3>
          <dl className="mt-5 divide-y divide-pale/15 border-y border-pale/15">
            {FAQS.map((faq) => (
              <div
                key={faq.question}
                className="grid gap-2 py-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] md:gap-8"
              >
                <dt className="font-display text-base leading-tight">{faq.question}</dt>
                <dd className="text-sm leading-relaxed text-pale/85">{faq.answer}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
