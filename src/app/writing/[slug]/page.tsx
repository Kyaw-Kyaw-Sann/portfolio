import type { Metadata } from "next";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { PageContainer } from "@/components/layout/page-container";
import { Badge } from "@/components/ui/badge";
import { site } from "@/data/site";
import { formatWritingDate, getAllPosts, getPostBySlug } from "@/lib/writing";

type WritingPostPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllPosts().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: WritingPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return { title: "Article not found" };
  }

  return {
    title: post.title,
    description: post.summary,
    openGraph: {
      title: `${post.title} | ${site.name}`,
      description: post.summary,
      type: "article",
      publishedTime: post.date,
    },
  };
}

export default async function WritingPostPage({ params }: WritingPostPageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const allPosts = getAllPosts();
  const currentIndex = allPosts.findIndex((item) => item.slug === post.slug);
  const nextPost =
    currentIndex >= 0 && currentIndex + 1 < allPosts.length
      ? allPosts[currentIndex + 1]
      : null;

  return (
    <>
      <Navbar />
      <main className="pt-20">
        <article>
          <header className="case-study-hero border-b border-border py-10 sm:py-12">
            <PageContainer>
              <div className="mx-auto max-w-3xl">
                <Link href="/writing" className="editorial-link text-sm text-muted">
                  <ArrowLeft size={16} aria-hidden="true" />
                  Back to writing
                </Link>

                <div className="mt-6 flex flex-wrap items-center gap-3 font-mono text-xs text-muted">
                  <time dateTime={post.date} className="text-signal-soft">
                    {formatWritingDate(post.date)}
                  </time>
                  <span aria-hidden="true">·</span>
                  <span>{post.readingTimeMinutes} min read</span>
                </div>

                <h1 className="mt-4 text-3xl font-semibold tracking-[-0.045em] text-foreground sm:text-5xl">
                  {post.title}
                </h1>

                {post.summary ? (
                  <p className="mt-4 text-base leading-7 text-muted sm:text-lg sm:leading-8">
                    {post.summary}
                  </p>
                ) : null}

                {post.tags.length > 0 ? (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <Badge key={tag} tone="signal">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                ) : null}
              </div>
            </PageContainer>
          </header>

          <section className="py-10 sm:py-14">
            <PageContainer>
              <div
                className="writing-prose mx-auto max-w-3xl"
                dangerouslySetInnerHTML={{ __html: post.contentHtml }}
              />
            </PageContainer>
          </section>

          <footer className="border-t border-border py-8">
            <PageContainer>
              <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-4">
                <Link href="/writing" className="editorial-link text-sm text-muted">
                  <ArrowLeft size={16} aria-hidden="true" />
                  All articles
                </Link>

                {nextPost ? (
                  <Link href={`/writing/${nextPost.slug}`} className="editorial-link text-sm">
                    <span>Next: {nextPost.title}</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                ) : null}
              </div>
            </PageContainer>
          </footer>
        </article>
      </main>
      <Footer />
    </>
  );
}
