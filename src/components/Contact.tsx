import { COMPANY, FAQS } from "../content";
import { ENQUIRY_FORM } from "../lib/sections";
import { ContactForm } from "./ContactForm";

export function Contact() {
  return (
    <section
      id="contact"
      data-tone="paper"
      className="min-h-[calc(100svh-10rem)] bg-paper px-4 pb-12 pt-24 text-ink sm:px-5 md:px-12 md:pb-28 md:pt-28"
    >
      <div className="mx-auto max-w-[1500px]">
        <p className="text-xs font-semibold tracking-[0.14em] text-drive uppercase">
          Contact &amp; quotations
        </p>
        <h2 className="mt-2 max-w-[14ch] font-display text-[clamp(1.4rem,6vw,2rem)] leading-[1.06] tracking-[-0.015em] md:text-[clamp(1.75rem,3.6vw,3rem)] md:leading-[1.04]">
          Quotation on request
        </h2>

        <div className="mt-10 grid gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <dl className="min-w-0 space-y-6 border-t border-sand-border pt-7">
            <div>
              <dt className="text-xs font-semibold tracking-[0.12em] text-drive uppercase">
                Based in
              </dt>
              <dd className="mt-1.5 font-display text-[clamp(1.35rem,2.2vw,1.9rem)] leading-none">
                {COMPANY.city}
              </dd>
              <p className="mt-2 text-sm text-muted">
                Tamil Nadu {COMPANY.pincode}, India
              </p>
            </div>

            <div>
              <dt className="text-xs font-semibold tracking-[0.12em] text-drive uppercase">
                Phone &amp; Email
              </dt>
              <dd className="mt-2 space-y-3">
                <a
                  href={`tel:${COMPANY.phone.replace(/\s+/g, "")}`}
                  className="doors"
                >
                  Call {COMPANY.phone}
                </a>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="block text-sm font-semibold text-drive underline decoration-drive/40 underline-offset-4 hover:text-ink"
                >
                  {COMPANY.email}
                </a>
              </dd>
            </div>

            <div>
              <dt className="text-xs font-semibold tracking-[0.12em] text-drive uppercase">
                Owner
              </dt>
              <dd className="mt-1 text-base font-medium">{COMPANY.proprietor}</dd>
            </div>

            <div>
              <dt className="text-xs font-semibold tracking-[0.12em] text-drive uppercase">
                Maintenance
              </dt>
              <dd className="mt-1 text-sm leading-relaxed text-muted">
                {COMPANY.maintenanceStates}
              </dd>
            </div>

            <div>
              <dt className="text-xs font-semibold tracking-[0.12em] text-drive uppercase">
                Pricing
              </dt>
              <dd className="mt-1 text-sm leading-relaxed text-muted">
                {COMPANY.pricing}. Options vary by model.
              </dd>
            </div>
          </dl>

          <div className="min-w-0 rounded-[3px] border border-sand-border bg-card p-5 md:p-8">
            {ENQUIRY_FORM ? (
              <>
                <h3 className="font-display text-2xl leading-tight md:text-3xl">
                  Request a quotation
                </h3>
                <p className="mt-3 max-w-[52ch] text-sm leading-relaxed text-muted">
                  Share the building type, the lift use and whether you need a new installation, maintenance or modernisation.
                </p>
                <div className="mt-7">
                  <ContactForm config={ENQUIRY_FORM} />
                </div>
              </>
            ) : (
              <>
                <p className="text-xs font-semibold tracking-[0.14em] text-drive uppercase">
                  Before requesting a quote
                </p>
                <h3 className="mt-3 font-display text-xl leading-tight md:text-3xl">
                  What to tell us about your lift
                </h3>
                <p className="mt-4 max-w-[52ch] text-sm leading-relaxed text-muted">
                  Pricing is by quotation on request. Share the building type, the lift use and whether you need a new installation, maintenance or modernisation.
                </p>
                <ul className="mt-6 grid gap-5 border-t border-sand-border pt-6 sm:grid-cols-2">
                  <li>
                    <h4 className="text-xs font-semibold tracking-[0.12em] text-drive uppercase">
                      Building type
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      Homes and villas, hotels, hospitals, offices, shops, factories and warehouses.
                    </p>
                  </li>
                  <li>
                    <h4 className="text-xs font-semibold tracking-[0.12em] text-drive uppercase">
                      Lift use
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      Passenger, home, hospital, goods, industrial and panoramic lifts, plus platforms, dumbwaiters and lift doors.
                    </p>
                  </li>
                  <li>
                    <h4 className="text-xs font-semibold tracking-[0.12em] text-drive uppercase">
                      Service
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      New installation, maintenance of existing systems, or modernisation of older lifts.
                    </p>
                  </li>
                  <li>
                    <h4 className="text-xs font-semibold tracking-[0.12em] text-drive uppercase">
                      Systems and finishes
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      Hydraulic or AC traction drives, machine room or MRL, manual or automatic doors, and glass, stainless steel or mild steel. Options vary by model.
                    </p>
                  </li>
                </ul>
              </>
            )}
          </div>
        </div>

        <div className="mt-10 border-t border-sand-border pt-8 md:mt-16 md:pt-10">
          <h3 className="text-xs font-semibold tracking-[0.14em] text-drive uppercase">
            Common questions
          </h3>

          {/* Mobile FAQ accordion */}
          <div className="mt-4 divide-y divide-sand-border border-y border-sand-border md:hidden">
            {FAQS.map((faq, idx) => (
              <details key={faq.question} open={idx === 0} className="group">
                <summary className="flex min-h-[48px] cursor-pointer list-none items-center justify-between gap-4 py-3 font-display text-base leading-snug text-ink">
                  <span>{faq.question}</span>
                  <span aria-hidden="true" className="shrink-0 text-drive group-open:rotate-180">
                    ▾
                  </span>
                </summary>
                <p className="pb-4 text-base leading-relaxed text-muted">{faq.answer}</p>
              </details>
            ))}
          </div>

          {/* Desktop FAQ list */}
          <dl className="mt-5 hidden divide-y divide-sand-border border-y border-sand-border md:block">
            {FAQS.map((faq) => (
              <div
                key={faq.question}
                className="grid gap-2 py-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] md:gap-8"
              >
                <dt className="font-display text-base leading-tight">{faq.question}</dt>
                <dd className="text-sm leading-relaxed text-muted">{faq.answer}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
