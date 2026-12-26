import type { Certification } from "../lib/sections";
import { SectionHeading } from "./SectionHeading";

interface Props {
  certifications: Certification[];
}

export function Certifications({ certifications }: Props) {
  if (!certifications.length) return null;

  return (
    <section id="certifications" className="bg-surface py-12 md:py-16">
      <div className="container-page">
        <SectionHeading label="Certifications" title="Documents and accreditation" />

        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((item) => (
            <li key={item.name} className="card flex flex-col">
              {item.image && (
                <img
                  src={item.image}
                  alt={item.alt ?? item.name}
                  className="mb-4 h-40 w-auto rounded-[3px] object-contain"
                />
              )}
              <h3 className="font-display text-lg leading-tight">{item.name}</h3>
              <p className="mt-2 text-sm text-ink/80">{item.issuer}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
