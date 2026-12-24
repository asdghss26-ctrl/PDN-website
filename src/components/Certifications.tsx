import type { Certification } from "../lib/sections";

interface Props {
  certifications: Certification[];
}

export function Certifications({ certifications }: Props) {
  if (!certifications.length) return null;

  return (
    <section
      id="certifications"
      data-tone="paper"
      className="bg-paper px-5 py-16 text-ink md:px-12 md:py-20"
    >
      <div className="mx-auto max-w-[1500px]">
        <p className="text-xs font-semibold tracking-[0.14em] text-drive uppercase">
          Certifications
        </p>
        <h2 className="mt-3 font-display text-[clamp(1.75rem,3.2vw,2.75rem)] leading-[1.05] tracking-[-0.015em]">
          Documents and accreditation
        </h2>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((item) => (
            <li key={item.name} className="border-t-2 border-drive pt-4">
              {item.image && (
                <img
                  src={item.image}
                  alt={item.alt ?? item.name}
                  className="mt-4 h-40 w-auto rounded-[3px] object-contain"
                />
              )}
              <h3 className="mt-3 font-display text-lg leading-tight">{item.name}</h3>
              <p className="mt-1 text-sm text-ink/75">{item.issuer}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
