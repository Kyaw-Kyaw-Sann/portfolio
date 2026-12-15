import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { PageContainer } from "@/components/layout/page-container";
import { Section } from "@/components/layout/section";
import { ProjectRepositoryLinks } from "@/components/projects/project-repository-links";
import { buttonClassName } from "@/components/ui/button";
import { projects } from "@/data/projects";
import type { Project } from "@/types/portfolio";

export function ProjectCta({ project }: { project: Project }) {
  const currentIndex = projects.findIndex((item) => item.slug === project.slug);
  const nextProject =
    currentIndex >= 0 && projects.length > 1
      ? projects[(currentIndex + 1) % projects.length]
      : null;

  return (
    <Section className="case-cta-section border-t border-border py-10 sm:py-12 lg:py-14">
      <PageContainer>
        <div className="case-cta-panel">
          <div>
            <h2 className="max-w-2xl text-2xl font-semibold tracking-[-0.045em] text-white sm:text-4xl">Explore the rest of the work.</h2>
            <p className="mt-4 max-w-xl text-sm leading-6 text-blue-100/80">Explore the other projects or verify this project when public links are available.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ProjectRepositoryLinks project={project} className={buttonClassName("secondary", "gap-2 border-white/40 bg-transparent text-white hover:border-white hover:bg-white/10")} />
            {project.liveUrl ? <a href={project.liveUrl} target="_blank" rel="noreferrer" className={buttonClassName("secondary", "gap-2 border-white/40 bg-transparent text-white hover:border-white hover:bg-white/10")}>
              Live demo <ArrowUpRight size={16} aria-hidden="true" />
            </a> : null}
            <Link href="/#projects" className={buttonClassName("secondary", "gap-2 border-white/40 bg-transparent text-white hover:border-white hover:bg-white/10")}>
              <ArrowLeft size={16} aria-hidden="true" /> All projects
            </Link>
            {nextProject ? (
              <Link
                href={nextProject.caseStudyUrl}
                className={buttonClassName("secondary", "gap-2 border-white/40 bg-white text-signal-strong hover:border-white hover:bg-blue-50")}
              >
                Next: {nextProject.name} <ArrowRight size={16} aria-hidden="true" />
              </Link>
            ) : null}
          </div>
        </div>
      </PageContainer>
    </Section>
  );
}
