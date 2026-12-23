import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PageContainer } from "@/components/layout/page-container";
import { Section } from "@/components/layout/section";
import { buttonClassName } from "@/components/ui/button";
import { ProjectImage } from "@/components/ui/project-image";
import { projects } from "@/data/projects";
import type { Project } from "@/types/portfolio";

const projectOrder = ["selo", "notiva", "readora", "quickseat"];
const orderedProjects = projectOrder.flatMap((slug) => {
  const project = projects.find((item) => item.slug === slug);
  return project ? [project] : [];
});

function ProjectMedia({ project }: { project: Project }) {
  const primaryScreenshot = project.screenshots[0];

  if (!primaryScreenshot) {
    return (
      <div className="project-media-stage grid place-items-center text-sm text-muted">
        Project preview unavailable
      </div>
    );
  }

  return (
    <div className="project-media-stage">
      <ProjectImage
        src={primaryScreenshot.src}
        alt={primaryScreenshot.alt}
        fill
        sizes="(min-width: 1280px) 580px, (min-width: 768px) 46vw, 100vw"
        className="object-contain p-2 sm:p-3"
      />
    </div>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article className="project-showcase group relative flex h-full flex-col rounded-md border border-border bg-surface-subtle p-5 transition-colors duration-200 hover:border-border-strong sm:p-6">
      <Link
        href={project.caseStudyUrl}
        scroll
        aria-label={`Read the ${project.name} case study`}
        className="absolute inset-0 z-10 rounded-md focus-visible:outline-offset-4"
      />

      <div className="pointer-events-none">
        <ProjectMedia project={project} />
      </div>

      <div className="pointer-events-none mt-5 flex flex-1 flex-col">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-2xl font-semibold tracking-tight text-signal-soft sm:text-3xl">
              {index + 1}.
            </span>
            <div>
              <h3 className="text-2xl font-semibold tracking-[-0.035em] sm:text-3xl">
                {project.name}
              </h3>
              <p className="mt-1 text-sm text-muted">{project.tagline}</p>
            </div>
          </div>
          <ArrowUpRight
            size={18}
            className="mt-1 shrink-0 text-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-signal-soft"
            aria-hidden="true"
          />
        </div>

        <p className="mt-3 font-mono text-xs text-signal-soft">
          {project.stack.join(" · ")}
        </p>

        <p className="mt-3 line-clamp-2 text-sm leading-6 text-muted">
          {project.description}
        </p>

        <ul className="mt-4 space-y-1.5 border-t border-border pt-4 text-sm leading-6 text-muted">
          {project.highlights.slice(0, 2).map((highlight) => (
            <li key={highlight} className="line-clamp-1 flex items-center gap-2.5">
              <span aria-hidden="true" className="size-1 shrink-0 rounded-full bg-signal" />
              <span className="truncate">{highlight}</span>
            </li>
          ))}
        </ul>

        <div className="relative z-20 mt-auto flex flex-wrap items-center gap-3 pt-5">
          <Link
            href={project.caseStudyUrl}
            scroll
            className={buttonClassName("primary", "pointer-events-auto gap-2")}
          >
            Case study
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}

export function FeaturedProjects() {
  return (
    <Section id="projects" aria-labelledby="projects-heading">
      <PageContainer>
        <div className="grid gap-6 border-b border-border pb-10 md:grid-cols-[1fr_0.7fr] md:items-end">
          <h2
            id="projects-heading"
            className="max-w-2xl text-3xl font-semibold tracking-[-0.045em] sm:text-4xl lg:text-[2.75rem]"
          >
            Products built from end to end.
          </h2>
          <p className="max-w-md text-sm leading-6 text-muted md:justify-self-end">
            Four completed applications demonstrating product thinking, backend architecture, and practical interface work.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {orderedProjects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>
      </PageContainer>
    </Section>
  );
}
