import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { PageContainer } from "@/components/layout/page-container";
import { Badge } from "@/components/ui/badge";
import { buttonClassName } from "@/components/ui/button";
import { ProjectImage } from "@/components/ui/project-image";
import type { Project } from "@/types/portfolio";
import { ProjectRepositoryLinks } from "@/components/projects/project-repository-links";

export function ProjectHero({ project }: { project: Project }) {
  const screenshot = project.screenshots[0];

  return (
    <section className="case-study-hero border-b border-border py-8 sm:py-10 lg:py-12">
      <PageContainer>
        <Link href="/#projects" className="editorial-link text-sm text-muted">
          <ArrowLeft size={16} aria-hidden="true" />
          Back to projects
        </Link>

        <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1.18fr)_minmax(20rem,0.82fr)] lg:items-end lg:gap-12">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge tone="signal">{project.statusLabel}</Badge>
              {project.stack.map((technology) => (
                <Badge key={technology} tone={technology === "AI Integration" ? "accent" : "default"}>
                  {technology}
                </Badge>
              ))}
            </div>
            <h1 className="mt-5 text-4xl font-semibold tracking-[-0.05em] sm:text-5xl lg:text-[3.5rem]">
              {project.name}.
            </h1>
            <p className="mt-3 text-lg leading-7 text-foreground sm:text-xl">{project.tagline}</p>
            <p className="mt-3 max-w-3xl text-base leading-7 text-muted">
              {project.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              {project.screenshots.length > 1 ? (
                <Link href="#screenshots" className={buttonClassName("primary")}>
                  View screenshots
                </Link>
              ) : null}
              <ProjectRepositoryLinks project={project} className={buttonClassName("secondary", "gap-2")} />
              {project.liveUrl ? (
                <a href={project.liveUrl} target="_blank" rel="noreferrer" className={buttonClassName("secondary", "gap-2")}>
                  Live demo <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              ) : null}
            </div>
          </div>

          {project.caseStudy.technologyRoles?.length ? (
            <dl className="border-t border-border">
              {project.caseStudy.technologyRoles.map((role) => (
                <div key={role.technology} className="grid grid-cols-[7rem_1fr] gap-4 border-b border-border py-4 text-sm">
                  <dt className="font-medium text-foreground">{role.technology}</dt>
                  <dd className="leading-6 text-muted">{role.responsibility}</dd>
                </div>
              ))}
            </dl>
          ) : null}
        </div>

        {screenshot ? (
          <figure className="case-hero-media mt-8 sm:mt-10">
            <div className="relative aspect-[16/9] overflow-hidden border border-border bg-surface">
              <ProjectImage
                src={screenshot.src}
                alt={screenshot.alt}
                fill
                priority
                sizes="(min-width: 1280px) 1200px, 100vw"
                className="object-contain p-2 sm:p-6"
              />
            </div>
            <figcaption className="mt-3 text-sm leading-6 text-muted">{screenshot.caption}</figcaption>
          </figure>
        ) : null}
      </PageContainer>
    </section>
  );
}
