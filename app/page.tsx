import rawData from "@/data/templates.json";
import type { HRConsultancyTemplateData } from "@/types/templates.types";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ImpactSection } from "@/components/sections/ImpactSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { WhySection } from "@/components/sections/WhySection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { TeamSection } from "@/components/sections/TeamSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { ContactSection } from "@/components/sections/ContactSection";

const templateData: HRConsultancyTemplateData = rawData;
const sectionData = templateData.categories.HRConsultancy.sections;
const commonData = templateData.common;

/*
  One landing page with a section for each page of the Workora website (no blog). Contact Us and Get a Quote
  are merged into the contact section. Each section's id (templates.json) matches the header links ("#about" → id="about").
*/
export default function Home() {
  return (
    <main className="flex-1">
      <HeroSection data={sectionData.Hero?.variants?.HRConsultancyHero1} company={commonData.company} />
      <AboutSection data={sectionData.About?.variants?.HRConsultancyAbout1} />
      <ImpactSection data={sectionData.Impact?.variants?.HRConsultancyImpact1} />
      <ServicesSection data={sectionData.Services?.variants?.HRConsultancyServices1} />
      <WhySection data={sectionData.Why?.variants?.HRConsultancyWhy1} />
      <ProcessSection data={sectionData.Process?.variants?.HRConsultancyProcess1} />
      <TeamSection data={sectionData.Team?.variants?.HRConsultancyTeam1} />
      <TestimonialsSection data={sectionData.Testimonials?.variants?.HRConsultancyTestimonials1} />
      <FaqSection data={sectionData.Faq?.variants?.HRConsultancyFaq1} />
      <ContactSection
        data={sectionData.Contact?.variants?.HRConsultancyContact1}
        form={sectionData.ContactForm?.variants?.HRConsultancyContactForm1}
        company={commonData.company}
      />
    </main>
  );
}
