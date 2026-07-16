import PageHero from "@/components/sections/PageHero";
import ContactForm from "@/components/sections/ContactForm";
import Faq from "@/components/sections/Faq";
import TerminalLabel from "@/components/ui/TerminalLabel";
import FadeInUp from "@/components/motion/FadeInUp";
import contactData from "@/data/contact.json";
import faqData from "@/data/faq.json";

export const metadata = {
  title: "Contact",
  description: "Tell Obsidian Labs about your project. We respond to every inquiry within one business day.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="$ init --contact"
        title="Tell us what you're building."
        body={contactData.responseTime}
      />

      <section className="border-b border-border bg-bg py-24">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-16 px-6 sm:px-8 lg:grid-cols-[3fr_2fr] lg:px-12">
          <ContactForm />

          <div className="flex flex-col gap-10">
            <FadeInUp className="border border-border p-8">
              <TerminalLabel>Office</TerminalLabel>
              <p className="mt-4 font-heading text-lg text-fg">{contactData.office.name}</p>
              {contactData.office.addressLines.map((line) => (
                <p key={line} className="text-sm text-fg-dim">
                  {line}
                </p>
              ))}
              <div className="mt-4 h-32 border border-dashed border-border-strong bg-bg-raised flex items-center justify-center">
                <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-fg-dim">
                  {contactData.mapEmbedPlaceholder}
                </span>
              </div>
            </FadeInUp>

            <FadeInUp delay={0.08} className="border border-border p-8">
              <TerminalLabel>Reach Us</TerminalLabel>
              <ul className="mt-4 flex flex-col gap-2 text-sm text-fg-dim">
                <li>
                  Email:{" "}
                  <a href={`mailto:${contactData.email}`} className="text-fg hover:text-accent">
                    {contactData.email}
                  </a>
                </li>
                <li>
                  Phone:{" "}
                  <a href={`tel:${contactData.phone}`} className="text-fg hover:text-accent">
                    {contactData.phone}
                  </a>
                </li>
              </ul>
            </FadeInUp>

            <FadeInUp delay={0.16} className="border border-border p-8">
              <TerminalLabel>Business Hours</TerminalLabel>
              <ul className="mt-4 flex flex-col gap-2 text-sm text-fg-dim">
                {contactData.businessHours.map((h) => (
                  <li key={h.days} className="flex justify-between gap-4">
                    <span>{h.days}</span>
                    <span className="text-fg">{h.hours}</span>
                  </li>
                ))}
              </ul>
            </FadeInUp>

            <FadeInUp delay={0.24} className="border border-border p-8">
              <TerminalLabel>Departments</TerminalLabel>
              <ul className="mt-4 flex flex-col gap-2 text-sm text-fg-dim">
                {contactData.departments.map((d) => (
                  <li key={d.email} className="flex justify-between gap-4">
                    <span>{d.label}</span>
                    <a href={`mailto:${d.email}`} className="text-fg hover:text-accent">
                      {d.email}
                    </a>
                  </li>
                ))}
              </ul>
            </FadeInUp>
          </div>
        </div>
      </section>

      <Faq faqs={faqData} />
    </>
  );
}
