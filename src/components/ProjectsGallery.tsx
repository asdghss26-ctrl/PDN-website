import { useCallback, useEffect, useRef, useState } from "react";
import type { Project, Testimonial } from "../lib/sections";

interface Props {
  projects: Project[];
  testimonials?: Testimonial[];
}

function useSnapDots<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [active, setActive] = useState(0);

  const onScroll = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const padding = parseFloat(getComputedStyle(el).scrollPaddingLeft) || 0;
    const items = Array.from(el.children) as HTMLElement[];
    if (!items.length) return;
    let closest = 0;
    let min = Number.POSITIVE_INFINITY;
    for (let i = 0; i < items.length; i += 1) {
      const dist = Math.abs(items[i].offsetLeft - padding - el.scrollLeft);
      if (dist < min) {
        min = dist;
        closest = i;
      }
    }
    setActive(closest);
  }, []);

  useEffect(() => {
    onScroll();
  }, [onScroll]);

  return { ref, active, onScroll };
}

function SnapDots({
  count,
  active,
  label,
  className = "sm:hidden",
}: {
  count: number;
  active: number;
  label: string;
  className?: string;
}) {
  if (count <= 1) return null;
  return (
    <div className={`mt-4 flex items-center justify-center gap-1.5 ${className}`} aria-label={label}>
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          aria-hidden="true"
          className={`h-1.5 rounded-full transition-[width,background-color] motion-reduce:transition-none ${
            i === active ? "w-4 bg-drive" : "w-1.5 bg-ink/25"
          }`}
        />
      ))}
      <span className="sr-only">
        {active + 1} of {count}
      </span>
    </div>
  );
}

export function ProjectsGallery({ projects, testimonials = [] }: Props) {
  const approvedProjects = projects.filter((p) => p.approvedByPDN);
  const approvedTestimonials = testimonials.filter((t) => t.approvedByPDN);
  const projectsCarousel = useSnapDots<HTMLUListElement>();
  const testimonialsCarousel = useSnapDots<HTMLUListElement>();

  if (!approvedProjects.length && !approvedTestimonials.length) return null;

  return (
    <section
      id="projects"
      data-tone="paper"
      className="border-t border-sand-border bg-paper px-4 py-10 text-ink sm:px-5 md:px-12 md:py-20"
    >
      <div className="mx-auto max-w-[1500px]">
        {approvedProjects.length > 0 && (
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-drive uppercase">
              Projects
            </p>
            <h2 className="mt-2 font-display text-2xl leading-[1.08] tracking-[-0.015em] md:mt-2.5 md:text-[clamp(1.75rem,3.2vw,2.75rem)] md:leading-[1.05]">
              Completed installations
            </h2>
            <ul
              ref={projectsCarousel.ref}
              onScroll={projectsCarousel.onScroll}
              className="-mx-4 mt-6 flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain scroll-pl-4 px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:grid sm:snap-none sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:overscroll-auto sm:scroll-pl-0 sm:px-0 sm:pb-0 md:mt-10 md:gap-6 lg:grid-cols-3"
            >
              {approvedProjects.map((project) => (
                <li
                  key={project.title}
                  className="flex w-[85vw] shrink-0 snap-start flex-col rounded-[3px] border border-sand-border border-t-2 border-t-drive bg-card p-3.5 transition-colors hover:border-ink sm:w-auto sm:shrink sm:p-5"
                >
                  {project.image && (
                    <img
                      src={project.image}
                      alt={project.alt ?? project.title}
                      width={project.width}
                      height={project.height}
                      loading="lazy"
                      decoding="async"
                      className="h-36 w-full rounded-[3px] object-cover sm:h-auto sm:aspect-[4/3]"
                    />
                  )}
                  <div className="mt-4 flex items-center justify-between gap-2">
                    <p className="text-xs font-semibold tracking-[0.08em] text-drive uppercase">
                      {project.location}
                    </p>
                    <span className="rounded-[2px] bg-nil px-2 py-0.5 text-[11px] font-medium text-muted">
                      {project.liftType}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-lg leading-tight">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {project.description}
                  </p>
                </li>
              ))}
            </ul>
            <SnapDots
              count={approvedProjects.length}
              active={projectsCarousel.active}
              label="Project position"
            />
          </div>
        )}

        {approvedTestimonials.length > 0 && (
          <div className={approvedProjects.length > 0 ? "mt-16 border-t border-sand-border pt-14" : ""}>
            <p className="text-xs font-semibold tracking-[0.14em] text-drive uppercase">
              Testimonials
            </p>
            <h2 className="mt-2.5 font-display text-[clamp(1.5rem,2.8vw,2.25rem)] leading-[1.08] tracking-[-0.015em]">
              What building owners &amp; facility teams say
            </h2>
            <ul
              ref={testimonialsCarousel.ref}
              onScroll={testimonialsCarousel.onScroll}
              className="-mx-4 mt-6 flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain scroll-pl-4 px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:grid md:snap-none md:grid-cols-3 md:gap-6 md:overflow-visible md:overscroll-auto md:scroll-pl-0 md:px-0 md:pb-0"
            >
              {approvedTestimonials.map((t) => (
                <li
                  key={t.author}
                  className="flex w-[85vw] shrink-0 snap-start flex-col justify-between rounded-[3px] border border-sand-border bg-nil/55 p-4 md:w-auto md:shrink md:p-6"
                >
                  <blockquote className="text-sm leading-relaxed text-muted">
                    “{t.quote}”
                  </blockquote>
                  <footer className="mt-5 border-t border-sand-border pt-4">
                    <p className="font-display text-base leading-tight text-ink">
                      {t.author}
                    </p>
                    <p className="mt-1 text-xs text-muted">
                      {t.role} · {t.location}
                    </p>
                  </footer>
                </li>
              ))}
            </ul>
            <SnapDots
              count={approvedTestimonials.length}
              active={testimonialsCarousel.active}
              label="Testimonial position"
              className="md:hidden"
            />
          </div>
        )}
      </div>
    </section>
  );
}
