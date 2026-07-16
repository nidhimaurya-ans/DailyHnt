import Link from "next/link";
import { notFound } from "next/navigation";
import teamData from "@/data/team.json";
import siteData from "@/data/site.json";
import homeData from "@/data/home.json";
import Badge from "@/components/ui/Badge";
import TerminalLabel from "@/components/ui/TerminalLabel";
import Button from "@/components/ui/Button";
import FadeInUp from "@/components/motion/FadeInUp";
import ContactCta from "@/components/sections/ContactCta";
import { IconTwitter, IconGithub, IconLinkedin, IconDribbble } from "@/components/ui/Icons";

const socialIcons = {
  twitter: IconTwitter,
  github: IconGithub,
  linkedin: IconLinkedin,
  dribbble: IconDribbble,
};

export function generateStaticParams() {
  return teamData.map((member) => ({ slug: member.slug }));
}

function getMember(slug) {
  return teamData.find((m) => m.slug === slug);
}

function initials(name) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("");
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const member = getMember(slug);
  if (!member) return {};
  return {
    title: member.name,
    description: `${member.name} — ${member.role} at ${siteData.name}. ${member.bio}`,
  };
}

export default async function TeamMemberPage({ params }) {
  const { slug } = await params;
  const member = getMember(slug);
  if (!member) notFound();

  const colleagues = teamData.filter((m) => m.slug !== member.slug).slice(0, 3);

  return (
    <>
      <section className="relative overflow-hidden border-b border-border bg-bg">
        <div className="absolute inset-0 bg-grid bg-grid-fade" aria-hidden="true" />
        <div className="relative mx-auto max-w-[1440px] px-6 py-24 sm:px-8 sm:py-32 lg:px-12">
          <FadeInUp className="grid grid-cols-1 gap-10 lg:grid-cols-[auto_1fr] lg:items-center">
            <div className="flex h-32 w-32 items-center justify-center border border-accent font-heading text-4xl text-accent">
              {initials(member.name)}
            </div>
            <div>
              <TerminalLabel>{member.department}</TerminalLabel>
              <h1 className="mt-4 font-heading text-3xl font-medium text-fg sm:text-5xl">{member.name}</h1>
              <p className="mt-2 font-mono text-sm uppercase tracking-[0.1em] text-fg-dim">
                {member.role} · {member.experience} experience
              </p>
              <div className="mt-6 flex items-center gap-3">
                {Object.entries(member.social || {}).map(([key, url]) => {
                  const Icon = socialIcons[key];
                  if (!Icon) return null;
                  return (
                    <a
                      key={key}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${member.name} on ${key}`}
                      className="border border-border p-2 text-fg-dim hover:border-accent hover:text-accent"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  );
                })}
              </div>
            </div>
          </FadeInUp>
        </div>
      </section>

      <section className="border-b border-border bg-bg py-20">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-16 px-6 sm:px-8 lg:grid-cols-[2fr_1fr] lg:px-12">
          <FadeInUp>
            <h2 className="font-heading text-xl font-medium text-fg">Bio</h2>
            <p className="mt-4 text-base leading-relaxed text-fg-dim">{member.bio}</p>
          </FadeInUp>
          <FadeInUp delay={0.1} className="border border-border p-6">
            <h2 className="font-mono text-xs uppercase tracking-[0.15em] text-fg-dim">Core Skills</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {member.skills.map((skill) => (
                <Badge key={skill}>{skill}</Badge>
              ))}
            </div>
          </FadeInUp>
        </div>
      </section>

      <section className="border-b border-border bg-bg-raised py-20">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
          <TerminalLabel>Other Team Members</TerminalLabel>
          <div className="mt-8 grid grid-cols-1 gap-px border border-border bg-border sm:grid-cols-3">
            {colleagues.map((c) => (
              <Link key={c.slug} href={`/team/${c.slug}`} className="group flex flex-col gap-3 bg-bg p-6 hover:bg-bg-raised">
                <div className="flex h-14 w-14 items-center justify-center border border-border-strong font-heading text-lg text-accent group-hover:border-accent">
                  {initials(c.name)}
                </div>
                <h3 className="font-heading text-base font-medium text-fg group-hover:text-accent">{c.name}</h3>
                <p className="font-mono text-xs uppercase tracking-[0.1em] text-fg-dim">{c.role}</p>
              </Link>
            ))}
          </div>
          <div className="mt-10">
            <Button href="/team" variant="secondary" prompt={false}>
              Back to Team
            </Button>
          </div>
        </div>
      </section>

      <ContactCta data={homeData.cta} />
    </>
  );
}
