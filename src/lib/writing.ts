import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";
import type { WritingPost, WritingPostMeta } from "@/types/portfolio";

const WRITING_DIR = path.join(process.cwd(), "src/content/writing");

function calculateReadingTime(markdown: string): number {
  const words = markdown.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

function parsePostFile(fileName: string): { meta: WritingPostMeta; content: string } {
  const slug = fileName.replace(/\.md$/, "");
  const fullPath = path.join(WRITING_DIR, fileName);
  const raw = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(raw);

  const meta: WritingPostMeta = {
    slug,
    title: typeof data.title === "string" ? data.title : slug,
    date: typeof data.date === "string" ? data.date : "2026-01-01",
    summary: typeof data.summary === "string" ? data.summary : "",
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    published: data.published !== false,
    readingTimeMinutes: calculateReadingTime(content),
  };

  return { meta, content };
}

export function getAllPosts(): WritingPostMeta[] {
  if (!fs.existsSync(WRITING_DIR)) {
    return [];
  }

  const files = fs.readdirSync(WRITING_DIR).filter((file) => file.endsWith(".md"));

  return files
    .map((file) => parsePostFile(file).meta)
    .filter((post) => post.published)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getAllTags(posts: WritingPostMeta[]): string[] {
  const tagSet = new Set<string>();
  for (const post of posts) {
    for (const tag of post.tags) {
      tagSet.add(tag);
    }
  }
  return Array.from(tagSet).sort();
}

export async function getPostBySlug(slug: string): Promise<WritingPost | null> {
  const filePath = path.join(WRITING_DIR, `${slug}.md`);
  if (!fs.existsSync(filePath)) {
    return null;
  }

  const { meta, content } = parsePostFile(`${slug}.md`);
  if (!meta.published) {
    return null;
  }

  const contentHtml = await marked.parse(content, { async: true });
  return {
    ...meta,
    contentHtml,
  };
}

export function formatWritingDate(dateString: string): string {
  const parsed = new Date(`${dateString}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) {
    return dateString;
  }

  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(parsed);
}
