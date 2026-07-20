import PageHero from "@/components/sections/PageHero";
import ServicesGrid from "@/components/sections/ServicesGrid";
import Faq from "@/components/sections/Faq";
import ContactCta from "@/components/sections/ContactCta";
import servicesData from "@/data/services.json";
import faqData from "@/data/faq.json";
import homeData from "@/data/home.json";
import HeroCube from "@/components/ui/Herocube";

export const metadata = {
  title: "Services",
  description: "Eight technical marketing disciplines — website development, mobile apps, SEO, email, social, custom applications, WordPress, and UI/UX design.",
};

export default function ServicesPage() {
  return (
    <>
     <PageHero
  eyebrow="$ ls ./services"
  title="Eight disciplines. One engineering-led team."
  body="We don't outsource execution. Every service below is delivered by the same in-house team that scopes it — designers and engineers working from one shared roadmap."
  rightContent={<HeroCube />}
/>
      <ServicesGrid services={servicesData} />
      <Faq faqs={faqData.slice(0, 6)} eyebrow="Common Questions" title="Before you reach out." />
      <ContactCta data={homeData.cta} />
    </>
  );
}
