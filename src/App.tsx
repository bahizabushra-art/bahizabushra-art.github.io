import { useState } from 'react';
import { ProjectEntry } from './data/portfolio';
import { Navbar } from './components/Navbar';
import { HeroSection } from './sections/HeroSection';
import { AboutSection } from './sections/AboutSection';
import { SkillsSection } from './sections/SkillsSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { AchievementsSection } from './sections/AchievementsSection';
import { ExperienceSection } from './sections/ExperienceSection';
import { ContactSection } from './sections/ContactSection';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { CVModal } from './components/CVModal';
import { PrintableCV } from './components/PrintableCV';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectEntry | null>(null);
  const [isCVOpen, setIsCVOpen] = useState(false);

  return (
    <>
      <div className="web-app-shell min-h-screen flex flex-col bg-[#FAF9F6] text-slate-900">
        <Navbar onOpenCV={() => setIsCVOpen(true)} />

        <main className="flex-1">
          <HeroSection onOpenCV={() => setIsCVOpen(true)} />
          <AboutSection />
          <ProjectsSection onSelectProject={setSelectedProject} />
          <SkillsSection />
          <AchievementsSection />
          <ExperienceSection />
          <ContactSection />
        </main>

        <Footer />

        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        <CVModal isOpen={isCVOpen} onClose={() => setIsCVOpen(false)} />
      </div>

      {/* Dedicated ATS-Conscious Single-Column Printable CV */}
      <PrintableCV />
    </>
  );
}
