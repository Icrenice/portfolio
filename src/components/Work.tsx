import Image from "next/image";
import ProjectCard from "./ProjectCard";
import { projects } from "@/data/projects";

export default function Work() {
  return (
    <section id="work" className="scroll-mt-6 bg-paper-deep/60">
      <div className="mx-auto w-full max-w-7xl px-6 py-24 md:px-12 md:py-32">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">Featured work</p>
            <h2 className="mt-5 font-serif text-4xl leading-[1.12] tracking-tight md:text-[2.75rem]">
              Selected
              <br />
              Projects
            </h2>
          </div>
          <a
            href="https://github.com/Icrenice"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-ink transition hover:text-accent"
          >
            View all on GitHub <span aria-hidden="true">→</span>
          </a>
        </div>

        {/* Overview grid */}
        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <li key={project.title}>
              <a href={`#project-${index + 1}`} className="group block">
                <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-paper ring-1 ring-stone/60 transition group-hover:ring-ink/30">
                  <Image
                    src={project.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                    className="object-contain p-6 transition duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
                  />
                </div>
                <p className="mt-4 text-sm font-medium text-ink">
                  {project.title}
                </p>
                <p className="mt-1 text-xs text-muted">{project.context}</p>
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-20">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
