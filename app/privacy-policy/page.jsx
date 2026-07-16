import PageHero from "@/components/sections/PageHero";
import siteData from "@/data/site.json";
import contactData from "@/data/contact.json";

export const metadata = {
  title: "Privacy Policy",
  description: "How Obsidian Labs collects, uses, and protects your information.",
};

const sections = [
  {
    title: "1. Information We Collect",
    body: "We collect information you provide directly to us, including your name, email address, company, and project details when you submit a contact form or subscribe to our newsletter. We also collect standard analytics data (pages visited, referral source, device type) through privacy-respecting analytics tooling.",
  },
  {
    title: "2. How We Use Information",
    body: "Information you submit is used to respond to your inquiry, scope potential engagements, and — if you opt in — send occasional build notes and product updates. We do not sell your data to third parties, ever.",
  },
  {
    title: "3. Cookies & Tracking",
    body: "This site uses minimal, functional cookies necessary for session handling and aggregate analytics. We do not use third-party advertising trackers or cross-site tracking pixels.",
  },
  {
    title: "4. Data Retention",
    body: "Contact form submissions are retained for as long as necessary to respond to your inquiry and maintain business records, typically no longer than 24 months unless an active engagement is in place.",
  },
  {
    title: "5. Your Rights",
    body: "You may request access to, correction of, or deletion of your personal data at any time by emailing us at the address below. We will respond within 30 days.",
  },
  {
    title: "6. Third-Party Services",
    body: "We use a small set of vetted third-party services (email delivery, analytics, hosting) that process data on our behalf under their own privacy commitments. We do not share data beyond what's required to operate these services.",
  },
  {
    title: "7. Changes to This Policy",
    body: "We may update this policy periodically. Material changes will be reflected with an updated revision date at the top of this page.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero eyebrow="$ cat privacy-policy.md" title="Privacy Policy" body="Last updated: January 2026" />
      <section className="border-b border-border bg-bg py-20">
        <div className="mx-auto flex max-w-3xl flex-col gap-10 px-6 sm:px-8">
          {sections.map((section) => (
            <div key={section.title}>
              <h2 className="font-heading text-xl font-medium text-fg">{section.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-fg-dim sm:text-base">{section.body}</p>
            </div>
          ))}
          <div>
            <h2 className="font-heading text-xl font-medium text-fg">8. Contact</h2>
            <p className="mt-3 text-sm leading-relaxed text-fg-dim sm:text-base">
              Questions about this policy can be sent to{" "}
              <a href={`mailto:${contactData.email}`} className="text-accent hover:underline">
                {contactData.email}
              </a>{" "}
              or {siteData.name}, {contactData.office.addressLines.join(", ")}.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
