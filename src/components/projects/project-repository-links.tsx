import type { Project } from "@/types/portfolio";

export function ProjectRepositoryLinks({ project, className }: { project: Project; className?: string }) {
  const links = project.githubLinks ?? (project.githubUrl ? [{ label: "GitHub", href: project.githubUrl }] : []);

  return links.map((link) => (
    <a key={link.href} href={link.href} target="_blank" rel="noreferrer" className={className} aria-label={`${project.name} ${link.label} repository`}>
      {link.label}
    </a>
  ));
}
