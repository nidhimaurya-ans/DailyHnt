import TeamGrid from "@/components/sections/TeamGrid";
import PageHero from "@/components/sections/PageHero";
import ContactCta from "@/components/sections/ContactCta";
import teamData from "@/data/team.json";
import homeData from "@/data/home.json";

export const metadata = {
  title: "Team",
  description: "The engineers, designers, and strategists who build every Obsidian Labs engagement.",
};

export default function TeamPage() {
  return (
    <>
      <PageHero
        eyebrow="$ cat team.json"
        title="The people who ship your project."
        body="No account managers relaying requirements. Every engagement is staffed directly by the engineers, designers, and strategists below."
      />
      <section className="border-b border-border bg-bg py-24">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
          <TeamGrid team={teamData} />
        </div>
      </section>
      <ContactCta data={homeData.cta} />
    </>
  );
}
