import { PageContainer } from "@/components/layout/page-container";
import { Section } from "@/components/layout/section";
import type { Project } from "@/types/portfolio";

export function ProjectOverview({ project }: { project: Project }) {
  const { overview, problem, solution } = project.caseStudy;

  return (
    <Section aria-labelledby="overview-heading" className="py-10 sm:py-12 lg:py-14">
      <PageContainer>
        <div className="grid gap-6 lg:grid-cols-[0.7fr_1.3fr] lg:gap-12">
          <h2 id="overview-heading" className="case-study-heading">
            Product context
          </h2>
          <div>
            <p className="text-lg leading-7 text-foreground sm:text-xl sm:leading-8">{overview}</p>
            <dl className="mt-6 grid border-t border-border md:grid-cols-2">
              <div className="border-b border-border py-4 md:border-r md:pr-6">
                <dt className="font-medium text-foreground">Problem</dt>
                <dd className="mt-2 text-sm leading-6 text-muted">{problem}</dd>
              </div>
              <div className="border-b border-border py-4 md:pl-6">
                <dt className="font-medium text-foreground">Solution</dt>
                <dd className="mt-2 text-sm leading-6 text-muted">{solution}</dd>
              </div>
            </dl>
          </div>
        </div>
      </PageContainer>
    </Section>
  );
}
