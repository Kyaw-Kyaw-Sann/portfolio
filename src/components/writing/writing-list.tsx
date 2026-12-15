"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import type { WritingPostMeta } from "@/types/portfolio";

type WritingListProps = {
  posts: WritingPostMeta[];
  tags: string[];
  formattedDates: Record<string, string>;
};

export function WritingList({ posts, tags, formattedDates }: WritingListProps) {
  const [selectedTag, setSelectedTag] = useState<string>("All");

  const visiblePosts =
    selectedTag === "All"
      ? posts
      : posts.filter((post) => post.tags.includes(selectedTag));

  return (
    <div>
      {tags.length > 0 ? (
        <div className="mb-8 flex flex-wrap items-center gap-2" role="group" aria-label="Filter articles by topic">
          <button
            type="button"
            onClick={() => setSelectedTag("All")}
            aria-pressed={selectedTag === "All"}
            className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
              selectedTag === "All"
                ? "border-signal bg-signal text-white"
                : "border-border bg-surface-subtle text-muted hover:border-border-strong hover:text-foreground"
            }`}
          >
            All ({posts.length})
          </button>
          {tags.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => setSelectedTag(tag)}
              aria-pressed={selectedTag === tag}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                selectedTag === tag
                  ? "border-signal bg-signal text-white"
                  : "border-border bg-surface-subtle text-muted hover:border-border-strong hover:text-foreground"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      ) : null}

      {visiblePosts.length > 0 ? (
        <div className="border-t border-border">
          {visiblePosts.map((post) => (
            <article key={post.slug} className="group border-b border-border">
              <Link
                href={`/writing/${post.slug}`}
                className="grid gap-4 py-6 transition-colors hover:bg-surface-subtle/60 sm:grid-cols-[11rem_1fr_auto] sm:items-start sm:px-3"
              >
                <div className="font-mono text-xs text-muted">
                  <time dateTime={post.date} className="block text-signal-soft">
                    {formattedDates[post.slug] ?? post.date}
                  </time>
                  <span className="mt-1 block">{post.readingTimeMinutes} min read</span>
                </div>

                <div>
                  <h2 className="text-xl font-semibold tracking-tight text-foreground transition-colors group-hover:text-signal-soft">
                    {post.title}
                  </h2>
                  {post.summary ? (
                    <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
                      {post.summary}
                    </p>
                  ) : null}
                  {post.tags.length > 0 ? (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {post.tags.map((tag) => (
                        <Badge key={tag}>{tag}</Badge>
                      ))}
                    </div>
                  ) : null}
                </div>

                <ArrowUpRight
                  size={18}
                  aria-hidden="true"
                  className="hidden shrink-0 text-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-signal-soft sm:block"
                />
              </Link>
            </article>
          ))}
        </div>
      ) : (
        <p className="border-y border-border py-10 text-sm text-muted">
          No articles published yet for this topic.
        </p>
      )}
    </div>
  );
}
