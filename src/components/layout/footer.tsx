import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/data/site";
import { PageContainer } from "./page-container";

export function Footer() {
  const year = new Date().getFullYear();
  const githubLink = site.socialLinks.find((l) => l.label === "GitHub");
  const telegramLink = site.socialLinks.find((l) => l.label === "Telegram");
  const emailLink = site.socialLinks.find((l) => l.label === "Email");

  return (
    <footer className="big-footer border-t border-border">
      <PageContainer>
        {/* Giant decorative name */}
        <p className="big-footer-name" aria-hidden="true">
          {site.name}
        </p>

        {/* Footer links */}
        <nav aria-label="Footer navigation" className="big-footer-links">
          {githubLink && (
            <a
              href={githubLink.href}
              className="big-footer-link"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          )}
          {telegramLink && (
            <a
              href={telegramLink.href}
              className="big-footer-link"
              target="_blank"
              rel="noreferrer"
            >
              Telegram
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          )}
          {emailLink && (
            <a href={emailLink.href} className="big-footer-link">
              Email
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          )}
          <Link href="/writing" className="big-footer-link">
            Writing
            <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
          <Link href={site.resumeUrl} className="big-footer-link">
            Resume
            <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </nav>

        {/* Bottom bar */}
        <div className="big-footer-bottom">
          <span className="text-xs uppercase tracking-[0.14em] text-signal-soft">
            {site.role}
          </span>
          <span className="text-xs text-muted">© {year}</span>
        </div>
      </PageContainer>
    </footer>
  );
}
