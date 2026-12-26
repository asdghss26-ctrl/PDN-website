import { COMPANY, FAQS } from "../content";
import { ENQUIRY_FORM } from "../lib/sections";
import { ContactForm } from "./ContactForm";
import { SectionHeading } from "./SectionHeading";

export function Contact() {
  return (
    <section id="contact" className="bg-page pb-16 pt-24 md:pb-24 md:pt-28">
      <div className="container-page">
        <SectionHeading
          label="Contact & quotations"
          title="Quotation on request"
          line={`${COMPANY.pricing}. Options vary by model.`}
          action={
            <a href="#request-quotation" className="doors">
              Request a quote
            </a>
          }
        />

        <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <dl className="space-y-6 border-t border-ink/15 pt-6">
            <div>
              <dt className="section-label">Based in</dt>
              <dd className="mt-2 font-display text-2xl leading-tight">
                {COMPANY.city}
              </dd>
              <p className="mt-2 text-sm text-ink/80">Tamil Nadu, India</p>
            </div>

            <div>
              <dt className="section-label">Owner</dt>
              <dd className="mt-2 text-base font-medium">{COMPANY.proprietor}</dd>
            </div>

            <div>
              <dt className="section-label">Maintenance</dt>
              <dd className="mt-2 text-sm leading-relaxed text-ink/85">
                {COMPANY.maintenanceStates}
              </dd>
            </div>

            <div>
              <dt className="section-label">Pricing</dt>
              <dd className="mt-2 text-sm leading-relaxed text-ink/85">
                {COMPANY.pricing}. Options vary by model.
              </dd>
            </div>
          </dl>

          <div
            id="request-quotation"
            className="card scroll-mt-24 p-6 md:p-8"
          >
            {ENQUIRY_FORM ? (
              <>
                <h3 className="section-title">Request a quotation</h3>
                <p className="section-line">
                  Share the building type, the lift use and whether you need a new installation, maintenance or modernisation.
                </p>
                <div className="mt-8">
                  <ContactForm config={ENQUIRY_FORM} />
                </div>
              </>
            ) : (
              <>
                <p className="section-label">Before requesting a quote</p>
                <h3 className="section-title mt-2">
                  What to tell us about your lift
                </h3>
                <p className="section-line">
                  Pricing is by quotation on request. Share the building type, the lift use and whether you need a new installation, maintenance or modernisation.
                </p>
                <ul className="mt-8 grid gap-6 border-t border-ink/15 pt-6 sm:grid-cols-2">
                  <li>
                    <h4 className="section-label">Building type</h4>
                    <p className="mt-2 text-sm leading-relaxed text-ink/80">
                      Homes and villas, hotels, hospitals, offices, shops, factories and warehouses.
                    </p>
                  </li>
                  <li>
                    <h4 className="section-label">Lift use</h4>
                    <p className="mt-2 text-sm leading-relaxed text-ink/80">
                      Passenger, home, hospital, goods, industrial and panoramic lifts, plus platforms, dumbwaiters and lift doors.
                    </p>
                  </li>
                  <li>
                    <h4 className="section-label">Service</h4>
                    <p className="mt-2 text-sm leading-relaxed text-ink/80">
                      New installation, maintenance of existing systems, or modernisation of older lifts.
                    </p>
                  </li>
                  <li>
                    <h4 className="section-label">Systems and finishes</h4>
                    <p className="mt-2 text-sm leading-relaxed text-ink/80">
                      Hydraulic or AC traction drives, machine room or MRL, manual or automatic doors, and glass, stainless steel or mild steel. Options vary by model.
                    </p>
                  </li>
                </ul>
                <p className="mt-6 border-t border-ink/15 pt-6 text-sm text-ink/80">
                  Online enquiry submission is not available yet. Once PDN provides an approved enquiry destination, a form will be added here.
                </p>
              </>
            )}
          </div>
        </div>

        <div className="mt-16 border-t border-ink/15 pt-8">
          <h3 className="section-label">Common questions</h3>
          <div className="mt-4 border-t border-ink/15">
            {FAQS.map((faq) => (
              <details key={faq.question} className="faq-item">
                <summary>{faq.question}</summary>
                <p className="faq-answer">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
