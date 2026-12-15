import type { Metadata } from "next";
import { Rss } from "lucide-react";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { PageContainer } from "@/components/layout/page-container";
import { WritingList } from "@/components/writing/writing-list";
import { site } from "@/data/site";
import { formatWritingDate, getAllPosts, getAllTags } from "@/lib/writing";

export const metadata: Metadata = {
  title: "Writing",
  description: `Technical notes, architecture lessons, and practical guides written by ${site.name}.`,
  openGraph: {
    title: `Writing | ${site.name}`,
    description: `Technical notes, architecture lessons, and practical guides written by ${site.name}.`,
    type: "website",
  },
};

export default function WritingPage() {
  const posts = getAllPosts();
  const tags = getAllTags(posts);
  const formattedDates = Object.fromEntries(
    posts.map((post) => [post.slug, formatWritingDate(post.date)]),
  );

  return (
    <>
      <Navbar />
      <main className="pt-20">
        <section className="case-study-hero border-b border-border py-10 sm:py-12 lg:py-14">
          <PageContainer>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <h1 className="text-4xl font-semibold tracking-[-0.05em] sm:text-5xl">
                  Writing.
                </h1>
                <p className="mt-4 max-w-2xl text-base leading-7 text-muted sm:text-lg">
                  Practical engineering notes, architecture decisions, and lessons learned while building web and mobile systems.
                </p>
              </div>
              <a
                href="/rss.xml"
                className="editorial-link text-sm text-muted"
              >
                <Rss size={15} aria-hidden="true" />
                RSS feed
              </a>
            </div>
          </PageContainer>
        </section>

        <section className="py-10 sm:py-12 lg:py-14">
          <PageContainer>
            <WritingList posts={posts} tags={tags} formattedDates={formattedDates} />
          </PageContainer>
        </section>
      </main>
      <Footer />
    </>
  );
}
