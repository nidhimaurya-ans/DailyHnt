import Hero from "@/components/sections/Hero";
import TrustedLogos from "@/components/sections/TrustedLogos";
import Stats from "@/components/sections/Stats";
import About from "@/components/sections/About";
import ServicesGrid from "@/components/sections/ServicesGrid";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import TeamPreview from "@/components/sections/TeamPreview";
import Testimonials from "@/components/sections/Testimonials";
import Faq from "@/components/sections/Faq";
import LatestBlogs from "@/components/sections/LatestBlogs";
import Newsletter from "@/components/sections/Newsletter";
import ContactCta from "@/components/sections/ContactCta";

import homeData from "@/data/home.json";
import servicesData from "@/data/services.json";
import teamData from "@/data/team.json";
import testimonialsData from "@/data/testimonials.json";
import blogsData from "@/data/blogs.json";
import faqData from "@/data/faq.json";

export default function Home() {
  return (
    <>
      <Hero data={homeData.hero} />
      <TrustedLogos data={homeData.trustedLogos} />
      <Stats data={homeData.stats} />
      <About data={homeData.aboutTeaser} />
      <ServicesGrid services={servicesData} />
      <WhyChooseUs data={homeData.whyChooseUs} />
      <TeamPreview team={teamData} />
      <Testimonials testimonials={testimonialsData} />
      <Faq faqs={faqData} />
      <LatestBlogs blogs={blogsData} />
      <Newsletter data={homeData.newsletter} />
      <ContactCta data={homeData.cta} />
    </>
  );
}
