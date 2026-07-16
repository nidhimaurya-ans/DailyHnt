import PageHero from "@/components/sections/PageHero";
import Stats from "@/components/sections/Stats";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import TeamPreview from "@/components/sections/TeamPreview";
import ContactCta from "@/components/sections/ContactCta";
import SectionHeading from "@/components/ui/SectionHeading";
import FadeInUp from "@/components/motion/FadeInUp";
import homeData from "@/data/home.json";
import teamData from "@/data/team.json";
import siteData from "@/data/site.json";

export const metadata = {
  title: "About",
  description: "Obsidian Labs is an engineering-driven digital agency. Learn how we work, why we exist, and who builds your project.",
};

const values = [
  {
    title: "Ship, don't theorize",
    description: "Every recommendation we make is one we're prepared to build ourselves. We don't hand off strategy we haven't stress-tested against implementation reality.",
  },
  {
    title: "Own the outcome",
    description: "One team, start to finish. No relay race between a strategy department and an outsourced dev shop losing context at every handoff.",
  },
  {
    title: "Default to documentation",
    description: "If it's not written down, it doesn't exist. Every architecture decision, API, and design pattern is documented for the team that inherits it — including yours.",
  },
  {
    title: "Measure what matters",
    description: "Vanity metrics don't pay invoices. We report against the numbers that move your business: revenue, retention, conversion, load time.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="$ cat about.md"
        title="We started this agency because handoffs were killing good work."
        body="Obsidian Labs exists because too many strong marketing strategies died in the gap between the people who planned them and the people who built them. We closed that gap."
      />

      <section className="border-b border-border bg-bg py-24">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-16 px-6 sm:px-8 lg:grid-cols-2 lg:px-12">
          <SectionHeading
            eyebrow="Our Origin"
            title="Built by engineers who were tired of watching campaigns stall on broken infrastructure."
            body="Obsidian Labs was founded by a team of platform engineers and designers who kept getting called in after another agency's launch had already failed — slow sites, unmaintainable codebases, marketing systems nobody could safely extend. We built the agency we wished existed: one where the strategist and the engineer are in the same room, on the same team, accountable to the same outcome."
          />
          <FadeInUp delay={0.1} className="flex flex-col gap-4 border border-border p-8">
            <span className="font-mono text-xs uppercase tracking-[0.15em] text-fg-dim">
              $ whoami --company
            </span>
            <p className="text-sm leading-relaxed text-fg-dim">{siteData.description}</p>
            <div className="mt-2 grid grid-cols-2 gap-4 border-t border-border pt-6">
              <div>
                <p className="font-heading text-2xl text-accent">2019</p>
                <p className="font-mono text-xs uppercase tracking-[0.1em] text-fg-dim">Founded</p>
              </div>
              <div>
                <p className="font-heading text-2xl text-accent">6</p>
                <p className="font-mono text-xs uppercase tracking-[0.1em] text-fg-dim">Core Team</p>
              </div>
              <div>
                <p className="font-heading text-2xl text-accent">8</p>
                <p className="font-mono text-xs uppercase tracking-[0.1em] text-fg-dim">Disciplines</p>
              </div>
              <div>
                <p className="font-heading text-2xl text-accent">SF</p>
                <p className="font-mono text-xs uppercase tracking-[0.1em] text-fg-dim">HQ Based</p>
              </div>
            </div>
          </FadeInUp>
        </div>
      </section>

      <Stats data={homeData.stats} />

      <section className="border-b border-border bg-bg py-24">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
          <SectionHeading eyebrow="Operating Principles" title="How we make decisions when nobody's watching." />
          <div className="mt-14 grid grid-cols-1 gap-px border border-border bg-border sm:grid-cols-2">
            {values.map((value, i) => (
              <FadeInUp key={value.title} delay={i * 0.05} className="bg-bg p-8">
                <span className="font-mono text-xs text-fg-dim">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 font-heading text-xl font-medium text-fg">{value.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-fg-dim">{value.description}</p>
              </FadeInUp>
            ))}
          </div>
        </div>
      </section>

      <WhyChooseUs data={homeData.whyChooseUs} />
      <TeamPreview team={teamData} />
      <ContactCta data={homeData.cta} />
    </>
  );
}
