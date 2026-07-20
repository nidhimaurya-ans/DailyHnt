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
import Image from "next/image";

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
              <span>{author ? author.name : "DailyHnt"}</span>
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
         <div className="relative mb-12 h-[260px] overflow-hidden rounded-2xl border border-border sm:h-[420px]">
  <Image
    src={post.image}
    alt={post.title}
    fill
    priority
    className="object-cover transition-transform duration-700 hover:scale-105"
  />

  {/* Optional dark overlay */}
  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

  {/* Category Badge */}
  <div className="absolute left-6 top-6">
    <Badge variant="accent">
      {post.category}
    </Badge>
  </div>
</div>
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

      <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {related.map((r) => (
          <Link
            key={r.slug}
            href={`/blog/${r.slug}`}
            className="group overflow-hidden rounded-2xl border border-border bg-bg transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:bg-bg-raised"
          >
            {/* Blog Image */}
            <div className="relative h-56 overflow-hidden">
              <Image
                src={r.image}
                alt={r.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

              {/* Category */}
              <div className="absolute left-4 top-4">
                <Badge variant="accent">
                  {r.category}
                </Badge>
              </div>
            </div>

            {/* Content */}
            <div className="flex flex-col p-6">
              <span className="font-mono text-xs uppercase tracking-[0.12em] text-fg-dim">
                {r.date} • {r.readingTime}
              </span>

              <h3 className="mt-3 font-heading text-xl font-medium text-fg transition-colors duration-300 group-hover:text-accent">
                {r.title}
              </h3>

              <p className="mt-3 flex-1 text-sm leading-relaxed text-fg-dim">
                {r.excerpt}
              </p>

              <span className="mt-6 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-accent">
                Read Article
                <IconArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </div>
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
