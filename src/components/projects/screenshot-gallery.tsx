"use client";

import { Expand, X } from "lucide-react";
import { useRef, useState } from "react";
import { PageContainer } from "@/components/layout/page-container";
import { Section } from "@/components/layout/section";
import { ProjectImage } from "@/components/ui/project-image";
import type { Project, Screenshot } from "@/types/portfolio";

export function ScreenshotGallery({ project }: { project: Project }) {
  const screenshots = project.screenshots.slice(1);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [activeScreenshot, setActiveScreenshot] = useState<Screenshot | null>(null);

  function openLightbox(screenshot: Screenshot) {
    setActiveScreenshot(screenshot);
    dialogRef.current?.showModal();
  }

  function closeLightbox() {
    dialogRef.current?.close();
  }

  return (
    <Section id="screenshots" aria-labelledby="screenshots-heading" className="scroll-mt-24 border-t border-border py-10 sm:py-12 lg:py-14">
      <PageContainer>
        <div className="flex flex-wrap items-end justify-between gap-5">
          <h2 id="screenshots-heading" className="case-study-heading">Interface evidence.</h2>
          <p className="max-w-sm text-sm leading-6 text-muted">
            Real screens from the implemented product workflows. Select any screen to inspect it larger.
          </p>
        </div>

        {screenshots.length ? (
          <div className="mt-6 grid gap-x-5 gap-y-7 md:grid-cols-2">
            {screenshots.map((screenshot, index) => {
              const isPortrait = screenshot.orientation === "portrait";
              const isLead = index === 0 && !isPortrait;
              return (
                <figure key={screenshot.src} className={`${isLead ? "md:col-span-2" : ""} ${isPortrait ? "mx-auto w-full max-w-sm" : ""}`}>
                  <button
                    type="button"
                    onClick={() => openLightbox(screenshot)}
                    aria-label={`Inspect larger screenshot: ${screenshot.alt}`}
                    className={`case-screenshot-frame group relative block w-full cursor-zoom-in overflow-hidden text-left transition-colors hover:border-signal ${isPortrait ? "aspect-[9/16]" : "aspect-[16/10]"}`}
                  >
                    <ProjectImage
                      src={screenshot.src}
                      alt={screenshot.alt}
                      fill
                      sizes={isPortrait ? "(min-width: 768px) 384px, 100vw" : isLead ? "(min-width: 1280px) 1200px, 100vw" : "(min-width: 1280px) 580px, (min-width: 768px) 50vw, 100vw"}
                      className="object-contain p-2 sm:p-4"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute right-3 bottom-3 inline-flex size-8 items-center justify-center rounded-md border border-border bg-background/85 text-muted opacity-0 backdrop-blur-sm transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100"
                    >
                      <Expand size={14} />
                    </span>
                  </button>
                  <figcaption className="mt-3 text-sm leading-6 text-muted">{screenshot.caption}</figcaption>
                </figure>
              );
            })}
          </div>
        ) : (
          <p className="mt-10 border-y border-border py-8 text-sm text-muted">Screenshots will be added when they are available.</p>
        )}
      </PageContainer>

      <dialog
        ref={dialogRef}
        aria-label={activeScreenshot ? activeScreenshot.alt : "Screenshot preview"}
        className="m-auto w-[min(94vw,72rem)] max-w-none rounded-lg border border-border-strong bg-surface p-0 text-foreground backdrop:bg-black/80 backdrop:backdrop-blur-sm"
        onClick={(event) => {
          if (event.target === event.currentTarget) closeLightbox();
        }}
        onClose={() => setActiveScreenshot(null)}
      >
        {activeScreenshot ? (
          <div className="flex flex-col">
            <div className="flex items-center justify-between gap-4 border-b border-border px-4 py-3 sm:px-6">
              <p className="text-sm text-muted">{activeScreenshot.caption}</p>
              <button
                type="button"
                autoFocus
                onClick={closeLightbox}
                aria-label="Close screenshot preview"
                className="inline-flex size-9 shrink-0 items-center justify-center rounded-md border border-border-strong bg-ink text-muted transition-colors hover:border-signal hover:text-foreground"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>
            <div className="relative h-[min(78vh,46rem)] w-full bg-ink">
              <ProjectImage
                src={activeScreenshot.src}
                alt={activeScreenshot.alt}
                fill
                sizes="94vw"
                className="object-contain p-3 sm:p-6"
              />
            </div>
          </div>
        ) : null}
      </dialog>
    </Section>
  );
}
