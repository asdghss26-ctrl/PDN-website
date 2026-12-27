import type { Project, Testimonial } from "../lib/sections";

interface Props {
  projects: Project[];
  testimonials?: Testimonial[];
}

export function ProjectsGallery({ projects, testimonials = [] }: Props) {
  if (!projects.length && !testimonials.length) return null;

  return (
    <section
      id="projects"
      data-tone="paper"
      className="border-t border-ink/15 bg-paper px-4 py-10 text-ink sm:px-5 md:px-12 md:py-20"
    >
      <div className="mx-auto max-w-[1500px]">
        {projects.length > 0 && (
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-drive uppercase">
              Projects
            </p>
            <h2 className="mt-2 font-display text-2xl leading-[1.08] tracking-[-0.015em] md:mt-2.5 md:text-[clamp(1.75rem,3.2vw,2.75rem)] md:leading-[1.05]">
              Completed installations
            </h2>
            <ul className="mt-6 flex snap-x gap-3 overflow-x-auto pb-2 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:pb-0 md:mt-10 md:gap-6 lg:grid-cols-3">
              {projects.map((project) => (
                <li
                  key={project.title}
                  className="flex w-[76vw] shrink-0 snap-start flex-col rounded-[3px] border border-ink/15 border-t-2 border-t-drive bg-white p-3.5 transition-colors hover:border-ink sm:w-auto sm:p-5"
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
                    <span className="rounded-[2px] bg-nil px-2 py-0.5 text-[11px] font-medium text-ink/80">
                      {project.liftType}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-lg leading-tight">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink/80">
                    {project.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        )}

        {testimonials.length > 0 && (
          <div className={projects.length > 0 ? "mt-16 border-t border-ink/15 pt-14" : ""}>
            <p className="text-xs font-semibold tracking-[0.14em] text-drive uppercase">
              Testimonials
            </p>
            <h2 className="mt-2.5 font-display text-[clamp(1.5rem,2.8vw,2.25rem)] leading-[1.08] tracking-[-0.015em]">
              What building owners &amp; facility teams say
            </h2>
            <ul className="mt-6 flex snap-x gap-3 overflow-x-auto pb-2 md:mt-8 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:pb-0">
              {testimonials.map((t) => (
                <li
                  key={t.author}
                  className="flex w-[78vw] shrink-0 snap-start flex-col justify-between rounded-[3px] border border-ink/15 bg-nil/55 p-4 md:w-auto md:p-6"
                >
                  <blockquote className="text-sm leading-relaxed text-ink/85">
                    “{t.quote}”
                  </blockquote>
                  <footer className="mt-5 border-t border-ink/15 pt-4">
                    <p className="font-display text-base leading-tight text-ink">
                      {t.author}
                    </p>
                    <p className="mt-1 text-xs text-ink/70">
                      {t.role} · {t.location}
                    </p>
                  </footer>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
