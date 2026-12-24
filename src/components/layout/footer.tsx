import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/data/site";
import { BrandMark } from "./brand-mark";
import { PageContainer } from "./page-container";

export function Footer() {
  const year = new Date().getFullYear();
  const githubLink = site.socialLinks.find((l) => l.label === "GitHub");
  const linkedinLink = site.socialLinks.find((l) => l.label === "LinkedIn");
  const telegramLink = site.socialLinks.find((l) => l.label === "Telegram");
  const emailLink = site.socialLinks.find((l) => l.label === "Email");

  return (
    <footer className="border-t border-border bg-ink/60 py-6">
      <PageContainer className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <Link
          href="/"
          aria-label={`${site.name} — Home`}
          className="flex items-center gap-3 rounded-md focus-visible:outline-offset-4"
        >
          <BrandMark className="size-8" />
          <span>
            <span className="block text-sm font-semibold tracking-tight text-foreground">
              {site.name}
            </span>
            <span className="block text-xs text-muted">
              {site.role} · © {year}
            </span>
          </span>
        </Link>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
          {githubLink && (
            <a
              href={githubLink.href}
              className="inline-flex items-center gap-1 text-muted transition-colors hover:text-foreground"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          )}
          {linkedinLink && (
            <a
              href={linkedinLink.href}
              className="inline-flex items-center gap-1 text-muted transition-colors hover:text-foreground"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          )}
          {telegramLink && (
            <a
              href={telegramLink.href}
              className="inline-flex items-center gap-1 text-muted transition-colors hover:text-foreground"
              target="_blank"
              rel="noreferrer"
            >
              Telegram
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          )}
          {emailLink && (
            <a
              href={emailLink.href}
              className="inline-flex items-center gap-1 text-muted transition-colors hover:text-foreground"
            >
              Email
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          )}
          <Link
            href="/writing"
            className="inline-flex items-center gap-1 text-muted transition-colors hover:text-foreground"
          >
            Writing
            <ArrowUpRight size={13} aria-hidden="true" />
          </Link>
          <Link
            href={site.resumeUrl}
            className="inline-flex items-center gap-1 text-muted transition-colors hover:text-foreground"
          >
            Resume
            <ArrowUpRight size={13} aria-hidden="true" />
          </Link>
        </nav>
      </PageContainer>
    </footer>
  );
}
