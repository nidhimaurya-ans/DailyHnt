import PageHero from "@/components/sections/PageHero";
import BlogList from "@/components/sections/BlogList";
import ContactCta from "@/components/sections/ContactCta";
import blogsData from "@/data/blogs.json";
import homeData from "@/data/home.json";

export const metadata = {
  title: "Blog",
  description: "Technical marketing notes from the Obsidian Labs build team — performance, SEO, deliverability, and agency process.",
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="$ tail -f build-notes.log"
        title="Field notes from the build team."
        body="Technical marketing, performance engineering, and honest opinions on why most agency deliverables don't survive contact with production."
      />
      <section className="border-b border-border bg-bg py-24">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
          <BlogList blogs={blogsData} />
        </div>
      </section>
      <ContactCta data={homeData.cta} />
    </>
  );
}
