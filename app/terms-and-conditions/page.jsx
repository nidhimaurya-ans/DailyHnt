import PageHero from "@/components/sections/PageHero";
import contactData from "@/data/contact.json";

export const metadata = {
  title: "Terms & Conditions",
  description: "The terms governing use of the Obsidian Labs website and engagement of our services.",
};

const sections = [
  {
    title: "1. Acceptance of Terms",
    body: "By accessing this website, you agree to be bound by these terms and conditions. If you do not agree, please discontinue use of the site.",
  },
  {
    title: "2. Services",
    body: "Obsidian Labs provides digital agency services including but not limited to website development, mobile app development, SEO, email marketing, social media marketing, custom web applications, WordPress development, and UI/UX design. Specific engagement terms, scope, and pricing are governed by individual signed statements of work, which take precedence over this general policy.",
  },
  {
    title: "3. Intellectual Property",
    body: "Upon full payment for a completed engagement, clients receive ownership of custom deliverables as specified in their statement of work. Obsidian Labs retains the right to showcase completed work in its portfolio unless otherwise agreed in writing.",
  },
  {
    title: "4. Website Content",
    body: "All content on this website — including copy, design, and code samples — is the property of Obsidian Labs and may not be reproduced without written permission.",
  },
  {
    title: "5. Limitation of Liability",
    body: "Obsidian Labs is not liable for indirect, incidental, or consequential damages arising from use of this website or from services rendered, beyond the fees paid for the specific engagement in question.",
  },
  {
    title: "6. Payment Terms",
    body: "Project payment schedules are defined per statement of work, typically structured as milestone-based installments. Late payments may result in pausing of active work until accounts are brought current.",
  },
  {
    title: "7. Governing Law",
    body: "These terms are governed by the laws of the State of California, without regard to conflict-of-law principles.",
  },
  {
    title: "8. Changes to Terms",
    body: "We may revise these terms periodically. Continued use of the website after changes constitutes acceptance of the revised terms.",
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHero eyebrow="$ cat terms.md" title="Terms & Conditions" body="Last updated: January 2026" />
      <section className="border-b border-border bg-bg py-20">
        <div className="mx-auto flex max-w-3xl flex-col gap-10 px-6 sm:px-8">
          {sections.map((section) => (
            <div key={section.title}>
              <h2 className="font-heading text-xl font-medium text-fg">{section.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-fg-dim sm:text-base">{section.body}</p>
            </div>
          ))}
          <div>
            <h2 className="font-heading text-xl font-medium text-fg">9. Contact</h2>
            <p className="mt-3 text-sm leading-relaxed text-fg-dim sm:text-base">
              Questions about these terms can be sent to{" "}
              <a href={`mailto:${contactData.email}`} className="text-accent hover:underline">
                {contactData.email}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
