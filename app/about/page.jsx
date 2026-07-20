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
  description:
    "Dailyhnt is an engineering-driven digital agency. Learn how we work, why we exist, and who builds your project.",
};

const values = [
  {
    title: "Ship, don't theorize",
    description:
      "Every recommendation we make is one we're prepared to build ourselves. We don't hand off strategy we haven't stress-tested against implementation reality.",
  },
  {
    title: "Own the outcome",
    description:
      "One team, start to finish. No relay race between a strategy department and an outsourced dev shop losing context at every handoff.",
  },
  {
    title: "Default to documentation",
    description:
      "If it's not written down, it doesn't exist. Every architecture decision, API, and design pattern is documented for the team that inherits it — including yours.",
  },
  {
    title: "Measure what matters",
    description:
      "Vanity metrics don't pay invoices. We report against the numbers that move your business: revenue, retention, conversion, load time.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="cat about.md"
        title="We started this agency because handoffs were killing good work."
          image="https://png.pngtree.com/png-vector/20240208/ourmid/pngtree-online-business-digital-marketing-png-image_11714320.png"
        body="DailyHnt exists because too many strong marketing strategies died in the gap between the people who planned them and the people who built them. We closed that gap."
      />

      <section className="border-b border-border bg-bg py-24">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-16 px-6 sm:px-8 lg:grid-cols-2 lg:px-12">
          <SectionHeading
            eyebrow="Our Origin"
            title="Built by engineers who were tired of watching campaigns stall on broken infrastructure."
            body="DailyHnt was founded by a team of platform engineers and designers who kept getting called in after another agency's launch had already failed — slow sites, unmaintainable codebases, marketing systems nobody could safely extend. We built the agency we wished existed: one where the strategist and the engineer are in the same room, on the same team, accountable to the same outcome."
          />
          <FadeInUp
            delay={0.1}
            className="flex flex-col gap-4 border border-border p-8"
          >
            <span className="font-mono text-xs uppercase tracking-[0.15em] text-fg-dim">
              $ whoami --company
            </span>
            <p className="text-sm leading-relaxed text-fg-dim">
              {siteData.description}
            </p>
            <div className="mt-2 grid grid-cols-2 gap-4 border-t border-border pt-6">
              <div>
                <p className="font-heading text-2xl text-accent">2019</p>
                <p className="font-mono text-xs uppercase tracking-[0.1em] text-fg-dim">
                  Founded
                </p>
              </div>
              <div>
                <p className="font-heading text-2xl text-accent">6</p>
                <p className="font-mono text-xs uppercase tracking-[0.1em] text-fg-dim">
                  Core Team
                </p>
              </div>
              <div>
                <p className="font-heading text-2xl text-accent">8</p>
                <p className="font-mono text-xs uppercase tracking-[0.1em] text-fg-dim">
                  Disciplines
                </p>
              </div>
              <div>
                <p className="font-heading text-2xl text-accent">SF</p>
                <p className="font-mono text-xs uppercase tracking-[0.1em] text-fg-dim">
                  HQ Based
                </p>
              </div>
            </div>
          </FadeInUp>
        </div>
      </section>

      <Stats data={homeData.stats} />

      {/* <section className="border-b border-border bg-bg py-24">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
          <SectionHeading
            eyebrow="Operating Principles"
            title="How we make decisions when nobody's watching."
          />
          <div className="mt-14 grid grid-cols-1 gap-px border border-border bg-border sm:grid-cols-2">
            {values.map((value, i) => (
              <FadeInUp
                key={value.title}
                delay={i * 0.05}
                className="bg-bg p-8"
              >
                <span className="font-mono text-xs text-fg-dim">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-heading text-xl font-medium text-fg">
                  {value.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-fg-dim">
                  {value.description}
                </p>
              </FadeInUp>
            ))}
          </div>
        </div>
      </section> */}

<section className="border-b border-border bg-bg py-24 overflow-hidden">
  <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
    <SectionHeading
      eyebrow="Operating Principles"
      title="How we make decisions when nobody's watching."
    />

    <div className="relative mt-20">

      {/* Glow */}
      <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-[140px]" />

      <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_520px_1fr]">

        {/* LEFT */}
        <div className="space-y-10">

          {values.slice(0, 2).map((value, i) => (
            <FadeInUp
              key={value.title}
              delay={i * 0.05}
              className="group relative rounded-2xl border border-border bg-bg-raised p-6 transition-all duration-300 hover:border-accent hover:shadow-[0_0_40px_rgba(140,69,255,.18)]"
            >
              <span className="font-mono text-xs text-accent">
                {String(i + 1).padStart(2, "0")}
              </span>

              <h3 className="mt-3 font-heading text-xl text-fg">
                {value.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-fg-dim">
                {value.description}
              </p>

              {/* Connector */}
              <div className="absolute right-[-60px] top-1/2 hidden h-px w-16 bg-border lg:block" />
            </FadeInUp>
          ))}

        </div>

        {/* CENTER */}
        <FadeInUp delay={0.2}>
          <div className="relative rounded-3xl border border-accent/40 bg-bg px-10 py-16 text-center shadow-[0_0_80px_rgba(140,69,255,.18)]">

            <div className="absolute inset-0 rounded-3xl border border-accent/20" />

            <span className="font-mono uppercase tracking-[0.25em] text-accent">
              DailyHnt
            </span>

            <h2 className="mt-6 font-heading text-5xl font-medium text-fg">
              OUR
              <br />
              PRINCIPLES
            </h2>

            <p className="mt-5 text-fg-dim">
              Engineering-first thinking that guides every decision we make.
            </p>

          </div>
        </FadeInUp>

        {/* RIGHT */}
        <div className="space-y-10">

          {values.slice(2, 4).map((value, i) => (
            <FadeInUp
              key={value.title}
              delay={i * 0.05}
              className="group relative rounded-2xl border border-border bg-bg-raised p-6 transition-all duration-300 hover:border-accent hover:shadow-[0_0_40px_rgba(140,69,255,.18)]"
            >
              <span className="font-mono text-xs text-accent">
                {String(i + 3).padStart(2, "0")}
              </span>

              <h3 className="mt-3 font-heading text-xl text-fg">
                {value.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-fg-dim">
                {value.description}
              </p>

              {/* Connector */}
              <div className="absolute left-[-60px] top-1/2 hidden h-px w-16 bg-border lg:block" />
            </FadeInUp>
          ))}

        </div>

      </div>

    </div>
  </div>
</section>






      <WhyChooseUs data={homeData.whyChooseUs} />
      <TeamPreview team={teamData} />
      <ContactCta data={homeData.cta} />
    </>
  );
}
