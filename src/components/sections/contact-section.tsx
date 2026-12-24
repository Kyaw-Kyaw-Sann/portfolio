import { ArrowUpRight, Download, MapPin, Send } from "lucide-react";
import Link from "next/link";
import { PageContainer } from "@/components/layout/page-container";
import { Section } from "@/components/layout/section";
import { EmailContact } from "@/components/ui/email-contact";
import { resume } from "@/data/resume";
import { site } from "@/data/site";

export function ContactSection() {
  const githubLink = site.socialLinks.find((link) => link.label === "GitHub");
  const linkedinLink = site.socialLinks.find((link) => link.label === "LinkedIn");
  const telegramLink = site.socialLinks.find((link) => link.label === "Telegram");

  return (
    <Section id="contact" aria-labelledby="contact-heading" className="contact-section border-t border-border">
      <PageContainer>
        <div className="contact-panel">
          <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
            <div>
              <p className="text-sm font-medium text-blue-100">
                Open to Junior Full-Stack Developer roles
              </p>

              <h2
                id="contact-heading"
                className="mt-3 max-w-3xl text-3xl font-semibold tracking-[-0.05em] text-white sm:text-4xl lg:text-5xl"
              >
                Let&apos;s build something useful.
              </h2>
              <p className="mt-5 max-w-xl text-base leading-7 text-blue-100/85">
                I am open to conversations about junior full-stack developer opportunities and practical software projects.
              </p>
              <p className="mt-4 inline-flex items-center gap-2 text-xs text-blue-100/80 sm:text-sm">
                <MapPin size={15} className="shrink-0" aria-hidden="true" />
                Based in Yangon · Open to on-site &amp; remote · Usually replies within 24 hours
              </p>
            </div>

            <div className="contact-actions border-t border-white/20 pt-6 text-white lg:border-t-0 lg:border-l lg:pl-10 lg:pt-0">
              <EmailContact />

              <div className="mt-6 border-t border-white/15 pt-5">
                <p className="text-xs font-medium text-blue-100/80">
                  Quick channels
                </p>
                <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                  {telegramLink ? (
                    <a
                      href={telegramLink.href}
                      target="_blank"
                      rel="noreferrer"
                      className="contact-link"
                    >
                      <Send size={15} aria-hidden="true" />
                      Telegram (@kyawhsan0)
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  ) : null}
                  {githubLink ? (
                    <a
                      href={githubLink.href}
                      target="_blank"
                      rel="noreferrer"
                      className="contact-link"
                    >
                      GitHub
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  ) : null}
                  {linkedinLink ? (
                    <a
                      href={linkedinLink.href}
                      target="_blank"
                      rel="noreferrer"
                      className="contact-link"
                    >
                      LinkedIn
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  ) : null}
                  <Link href={site.resumeUrl} className="contact-link">
                    Resume
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </Link>
                  <a
                    href={resume.downloadUrl}
                    download="Kyaw_Kyaw_Hsan_Resume.pdf"
                    className="contact-link"
                  >
                    <Download size={15} aria-hidden="true" />
                    Download PDF
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </PageContainer>
    </Section>
  );
}
