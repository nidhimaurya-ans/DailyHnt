import Link from "next/link";
import { notFound } from "next/navigation";
import servicesData from "@/data/services.json";
import siteData from "@/data/site.json";
import homeData from "@/data/home.json";
import TerminalLabel from "@/components/ui/TerminalLabel";
import SectionHeading from "@/components/ui/SectionHeading";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Accordion from "@/components/ui/Accordion";
import FadeInUp from "@/components/motion/FadeInUp";
import ContactCta from "@/components/sections/ContactCta";
import {
  IconCode,
  IconDevice,
  IconSearch,
  IconMail,
  IconShare,
  IconTerminal,
  IconLayers,
  IconGrid,
  IconCheck,
  IconArrowRight,
} from "@/components/ui/Icons";

const iconMap = {
  code: IconCode,
  device: IconDevice,
  search: IconSearch,
  mail: IconMail,
  share: IconShare,
  terminal: IconTerminal,
  layers: IconLayers,
  grid: IconGrid,
};

export function generateStaticParams() {
  return servicesData.map((service) => ({ slug: service.slug }));
}

function getService(slug) {
  return servicesData.find((s) => s.slug === slug);
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return {
    title: service.title,
    description: service.shortDescription,
    openGraph: {
      title: `${service.title} | ${siteData.name}`,
      description: service.shortDescription,
    },
  };
}

export default async function ServiceDetailPage({ params }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const Icon = iconMap[service.icon] || IconGrid;
  const related = servicesData.filter((s) => service.relatedSlugs.includes(s.slug));

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border bg-bg">
        <div className="absolute inset-0 bg-grid bg-grid-fade" aria-hidden="true" />
        <div className="relative mx-auto max-w-[1440px] px-6 py-24 sm:px-8 sm:py-32 lg:px-12">
          <FadeInUp className="flex max-w-3xl flex-col gap-5">
            <div className="flex items-center gap-4">
              <TerminalLabel marker="&gt;">{`service / ${service.number}`}</TerminalLabel>
              <Icon className="h-6 w-6 text-accent" />
            </div>
            <h1 className="text-balance font-heading text-4xl font-medium leading-[1.08] text-fg sm:text-5xl md:text-6xl">
              {service.heroHeadline}
            </h1>
            <p className="text-base leading-relaxed text-fg-dim sm:text-lg">{service.heroSubcopy}</p>
            <div className="mt-4">
              <Button href="/contact" variant="primary">
                Start This Project
              </Button>
            </div>
          </FadeInUp>
        </div>
      </section>

      {/* Benefits */}
      <section className="border-b border-border bg-bg py-24">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
          <SectionHeading eyebrow="Benefits" title="Why teams bring this to us." />
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {service.benefits.map((benefit, i) => (
              <FadeInUp key={benefit.title} delay={i * 0.06} className="border border-border bg-bg-raised p-8">
                <h3 className="font-heading text-lg font-medium text-fg">{benefit.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-fg-dim">{benefit.description}</p>
              </FadeInUp>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-b border-border bg-bg-raised py-24">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
          <SectionHeading eyebrow="What's Included" title="Every engagement ships with this baseline." />
          <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {service.features.map((feature, i) => (
              <FadeInUp key={feature} delay={i * 0.04} className="flex items-start gap-3 border border-border bg-bg p-5">
                <IconCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span className="text-sm text-fg">{feature}</span>
              </FadeInUp>
            ))}
          </div>
        </div>
      </section>

      {/* Workflow / Build Pipeline */}
      <section className="border-b border-border bg-bg py-24">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
          <SectionHeading eyebrow="Build Pipeline" title="How the engagement runs, stage by stage." />
          <div className="mt-14 flex flex-col">
            {service.workflow.map((step, i) => (
              <FadeInUp
                key={step.step}
                delay={i * 0.06}
                className="grid grid-cols-[auto_1fr] gap-6 border-t border-border py-8 last:border-b sm:grid-cols-[100px_1fr]"
              >
                <span className="font-mono text-3xl text-accent">{step.step}</span>
                <div>
                  <h3 className="font-heading text-lg font-medium text-fg">{step.title}</h3>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-fg-dim">{step.description}</p>
                </div>
              </FadeInUp>
            ))}
          </div>
        </div>
      </section>

      {/* Technologies */}
      <section className="border-b border-border bg-bg-raised py-24">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
          <SectionHeading eyebrow="Tech Stack" title="Tools we reach for on this engagement." />
          <div className="mt-10 flex flex-wrap gap-3">
            {service.technologies.map((tech) => (
              <Badge key={tech} variant="default" className="text-xs">
                {tech}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing CTA */}
      <section className="border-b border-border bg-bg py-16">
        <FadeInUp className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-6 border border-accent bg-bg-raised p-8 px-6 sm:flex-row sm:items-center sm:px-8 lg:px-12">
          <div>
            <p className="font-heading text-2xl font-medium text-fg sm:text-3xl">
              {service.pricingCta.headline}
            </p>
            <p className="mt-2 text-sm text-fg-dim">{service.pricingCta.body}</p>
          </div>
          <Button href="/contact" variant="primary" className="shrink-0">
            Get a Quote
          </Button>
        </FadeInUp>
      </section>

      {/* FAQ */}
      <section className="border-b border-border bg-bg py-24">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_2fr]">
            <SectionHeading eyebrow="FAQ" title="Specific to this service." />
            <FadeInUp delay={0.1}>
              <Accordion items={service.faq} />
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="border-b border-border bg-bg-raised py-24">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
          <SectionHeading eyebrow="Related Services" title="Often paired with this engagement." />
          <div className="mt-14 grid grid-cols-1 gap-px border border-border bg-border sm:grid-cols-3">
            {related.map((r) => {
              const RIcon = iconMap[r.icon] || IconGrid;
              return (
                <Link
                  key={r.slug}
                  href={`/services/${r.slug}`}
                  className="group flex flex-col gap-4 bg-bg p-6 hover:bg-bg-raised"
                >
                  <RIcon className="h-6 w-6 text-accent" />
                  <h3 className="font-heading text-base font-medium text-fg group-hover:text-accent">
                    {r.title}
                  </h3>
                  <span className="mt-auto flex items-center gap-2 font-mono text-xs uppercase tracking-[0.1em] text-fg-dim group-hover:text-accent">
                    Learn more <IconArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <ContactCta data={homeData.cta} />
    </>
  );
}
