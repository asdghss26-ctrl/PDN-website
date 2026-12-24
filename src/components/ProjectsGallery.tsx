import type { Project } from "../lib/sections";

interface Props {
  projects: Project[];
}

export function ProjectsGallery({ projects }: Props) {
  if (!projects.length) return null;

  return (
    <section
      id="projects"
      data-tone="night"
      className="bg-night px-5 py-16 text-pale md:px-12 md:py-20"
    >
      <div className="mx-auto max-w-[1500px]">
        <p className="text-xs font-semibold tracking-[0.14em] text-turn uppercase">
          Projects
        </p>
        <h2 className="mt-3 font-display text-[clamp(1.75rem,3.2vw,2.75rem)] leading-[1.05] tracking-[-0.015em]">
          Completed installations
        </h2>
        <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <li key={project.title} className="border-t-2 border-turn pt-4">
              {project.image && (
                <img
                  src={project.image}
                  alt={project.alt ?? project.title}
                  width={project.width}
                  height={project.height}
                  loading="lazy"
                  decoding="async"
                  className="mt-4 aspect-[4/3] w-full rounded-[3px] object-cover"
                />
              )}
              <h3 className="mt-4 font-display text-lg leading-tight">{project.title}</h3>
              <p className="mt-1 text-xs font-semibold tracking-[0.1em] text-turn uppercase">
                {project.location}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-pale/80">
                {project.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
