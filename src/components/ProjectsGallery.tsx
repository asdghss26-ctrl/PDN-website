import type { Project } from "../lib/sections";
import { SectionHeading } from "./SectionHeading";

interface Props {
  projects: Project[];
}

export function ProjectsGallery({ projects }: Props) {
  if (!projects.length) return null;

  return (
    <section id="projects" className="bg-page py-12 md:py-16">
      <div className="container-page">
        <SectionHeading label="Projects" title="Completed installations" />

        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <li key={project.title} className="card flex flex-col">
              {project.image && (
                <img
                  src={project.image}
                  alt={project.alt ?? project.title}
                  className="mb-4 aspect-[4/3] w-full rounded-[3px] border border-ink/10 object-cover"
                />
              )}
              <h3 className="font-display text-lg leading-tight">{project.title}</h3>
              <p className="mt-2 text-xs font-semibold tracking-[0.1em] text-primary uppercase">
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
