import type { Project } from "../lib/sections";

interface Props {
  projects: Project[];
}

export function ProjectsGallery({ projects }: Props) {
  if (!projects.length) return null;

  return (
    <section
      id="projects"
      data-tone="paper"
      className="border-t border-ink/15 bg-paper px-5 py-16 text-ink md:px-12 md:py-20"
    >
      <div className="mx-auto max-w-[1500px]">
        <p className="text-xs font-semibold tracking-[0.14em] text-drive uppercase">
          Projects
        </p>
        <h2 className="mt-3 font-display text-[clamp(1.75rem,3.2vw,2.75rem)] leading-[1.05] tracking-[-0.015em]">
          Completed installations
        </h2>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <li
              key={project.title}
              className="rounded-[3px] border border-ink/15 border-t-2 border-t-drive bg-white p-5"
            >
              {project.image && (
                <img
                  src={project.image}
                  alt={project.alt ?? project.title}
                  width={project.width}
                  height={project.height}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full rounded-[3px] object-cover"
                />
              )}
              <h3 className="mt-4 font-display text-lg leading-tight">{project.title}</h3>
              <p className="mt-1 text-xs font-semibold tracking-[0.1em] text-drive uppercase">
                {project.location}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink/80">
                {project.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
