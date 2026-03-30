import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import StatsSection from "@/components/StatsSection";
import AboutSection from "@/components/AboutSection";
import SkillsSection from "@/components/SkillsSection";
import ToolsSection from "@/components/ToolsSection";
import ExperienceSection from "@/components/ExperienceSection";
import EducationSection from "@/components/EducationSection";
import ServicesSection from "@/components/ServicesSection";
import ProjectsSection from "@/components/ProjectsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import SectionDivider from "@/components/SectionDivider";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <SectionDivider variant="glow" />
      <StatsSection />
      <SectionDivider variant="dots" />
      <AboutSection />
      <SectionDivider />
      <SkillsSection />
      <SectionDivider variant="glow" />
      <ToolsSection />
      <SectionDivider variant="dots" />
      <ExperienceSection />
      <SectionDivider />
      <EducationSection />
      <SectionDivider variant="glow" />
      <ServicesSection />
      <SectionDivider variant="dots" />
      <ProjectsSection />
      <SectionDivider />
      <TestimonialsSection />
      <SectionDivider variant="glow" />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Index;
