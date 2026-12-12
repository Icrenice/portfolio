import type { Project } from "@/data/projects";
import Image from "next/image";

type ProjectCardProps = {
  project: Project;
  index: number;
};

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const reversed = index % 2 === 1;

  return (
    <article
      id={`project-${index + 1}`}
      className="grid scroll-mt-6 gap-10 border-t border-stone py-16 lg:grid-cols-2 lg:gap-16"
    >
      <div
        className={`relative aspect-[4/3] overflow-hidden rounded-xl bg-paper-deep ring-1 ring-stone/60 ${
          reversed ? "lg:order-2" : ""
        }`}
      >
        <Image
          src={project.image}
          alt={`${project.title} preview`}
          fill
          sizes="(min-width: 1280px) 560px, (min-width: 1024px) 45vw, 100vw"
          className="object-contain p-8 md:p-12"
        />
      </div>

      <div className="flex flex-col">
        <div className="flex items-baseline justify-between gap-4">
          <span className="font-serif text-sm text-accent">
            {String(index + 1).padStart(2, "0")}
          </span>
          <p className="eyebrow text-right">
            {project.context}
            {project.period && ` · ${project.period}`}
          </p>
        </div>

        <h3 className="mt-6 font-serif text-3xl tracking-tight md:text-4xl">
          {project.title}
        </h3>

        <p className="mt-5 text-[0.95rem] leading-relaxed text-muted">
          {project.description}
        </p>

        <div className="mt-8 border-l-2 border-accent/50 pl-5">
          <p className="eyebrow">My contribution</p>
          <p className="mt-3 text-[0.95rem] leading-relaxed text-ink/80">
            {project.contribution}
          </p>
        </div>

        <ul className="mt-8 flex flex-wrap gap-2" aria-label="Technologies">
          {project.technologies.map((technology) => (
            <li
              key={technology}
              className="rounded-full border border-stone px-3 py-1 text-xs text-ink/70"
            >
              {technology}
            </li>
          ))}
        </ul>

        {project.links && project.links.length > 0 && (
          <div className="mt-auto flex flex-wrap gap-x-6 gap-y-3 pt-10">
            {project.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-ink transition hover:text-accent"
              >
                {link.label} <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
