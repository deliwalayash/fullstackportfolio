import Navbar from "./components/Navbar";
import GSAPWrapper from "./components/GSAPWrapper";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import SkillsSection from "./components/SkillsSection";
import ExperienceSection from "./components/ExperienceSection";
import ProjectsSection from "./components/ProjectsSection";
import CertificationsSection from "./components/CertificationsSection";
import ContactSection from "./components/ContactSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#07090e] text-slate-100 flex flex-col selection:bg-sky-500 selection:text-slate-950">
      <Navbar />
      <GSAPWrapper>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <CertificationsSection />
        <ContactSection />
      </GSAPWrapper>
    </main>
  );
}
