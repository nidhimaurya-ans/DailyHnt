import Link from "next/link";
import { notFound } from "next/navigation";
import blogsData from "@/data/blogs.json";
import teamData from "@/data/team.json";
import siteData from "@/data/site.json";
import homeData from "@/data/home.json";
import Badge from "@/components/ui/Badge";
import TerminalLabel from "@/components/ui/TerminalLabel";
import FadeInUp from "@/components/motion/FadeInUp";
import ContactCta from "@/components/sections/ContactCta";
import { IconArrowRight } from "@/components/ui/Icons";

export function generateStaticParams() {
  return blogsData.map((post) => ({ slug: post.slug }));
}

function getPost(slug) {
  return blogsData.find((p) => p.slug === slug);
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: `${post.title} | ${siteData.name}`,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
    },
  };
}

export default async function BlogDetailPage({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const author = teamData.find((t) => t.slug === post.author);
  const related = blogsData.filter((p) => post.relatedSlugs?.includes(p.slug));

  return (
    <>
      <section className="relative overflow-hidden border-b border-border bg-bg">
        <div className="absolute inset-0 bg-grid bg-grid-fade" aria-hidden="true" />
        <div className="relative mx-auto max-w-3xl px-6 py-24 sm:px-8 sm:py-32">
          <FadeInUp className="flex flex-col gap-5">
            <TerminalLabel marker="&gt;">{post.category}</TerminalLabel>
            <h1 className="text-balance font-heading text-3xl font-medium leading-[1.1] text-fg sm:text-5xl">
              {post.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 font-mono text-xs uppercase tracking-[0.1em] text-fg-dim">
              <span>{author ? author.name : "Obsidian Labs"}</span>
              <span aria-hidden="true">·</span>
              <span>{post.date}</span>
              <span aria-hidden="true">·</span>
              <span>{post.readingTime} read</span>
            </div>
          </FadeInUp>
        </div>
      </section>

      <article className="border-b border-border bg-bg py-20">
        <div className="mx-auto max-w-3xl px-6 sm:px-8">
          <div className={`mb-12 h-56 bg-gradient-to-br ${post.coverGradient} opacity-80`} aria-hidden="true" />
          <div className="flex flex-col gap-6">
            {post.content.map((paragraph, i) => (
              <FadeInUp key={i} delay={i * 0.03}>
                <p className="text-base leading-relaxed text-fg-dim sm:text-lg">{paragraph}</p>
              </FadeInUp>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap gap-2 border-t border-border pt-8">
            {post.tags.map((tag) => (
              <Badge key={tag}>{tag}</Badge>
            ))}
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="border-b border-border bg-bg-raised py-20">
          <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
            <TerminalLabel>Related Reading</TerminalLabel>
            <div className="mt-8 grid grid-cols-1 gap-px border border-border bg-border sm:grid-cols-2">
              {related.map((r) => (
                <Link key={r.slug} href={`/blog/${r.slug}`} className="group flex flex-col gap-3 bg-bg p-6 hover:bg-bg-raised">
                  <h3 className="font-heading text-base font-medium text-fg group-hover:text-accent">{r.title}</h3>
                  <p className="text-sm text-fg-dim">{r.excerpt}</p>
                  <span className="mt-auto flex items-center gap-2 font-mono text-xs uppercase tracking-[0.1em] text-fg-dim group-hover:text-accent">
                    Read <IconArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <ContactCta data={homeData.cta} />
    </>
  );
}
