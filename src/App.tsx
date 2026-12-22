/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { ProjectItem } from './data/portfolioData';
import { IntroPreloader } from './components/IntroPreloader';
import { ScrollProgress } from './components/ScrollProgress';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ProjectsSection } from './components/ProjectsSection';
import { CaseStudyModal } from './components/CaseStudyModal';
import { TechStackSection } from './components/TechStackSection';
import { EducationCertsSection } from './components/EducationCertsSection';
import { LeadershipSection } from './components/LeadershipSection';
import { BeyondCodeSection } from './components/BeyondCodeSection';
import { ContactFooter } from './components/ContactFooter';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [heroReady, setHeroReady] = useState(false);

  const handleRevealStart = useCallback(() => {
    setHeroReady(true);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F1F0EC] text-[#111111] selection:bg-[#FF5733] selection:text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:px-4 focus:py-2 focus:bg-[#111111] focus:text-white focus:font-display focus:text-xs focus:uppercase"
        >
          Skip to main content
        </a>

        <IntroPreloader onRevealStart={handleRevealStart} />
        <ScrollProgress />
        <Navbar />

        <main id="main-content">
          <HeroSection onSelectProject={setSelectedProject} heroReady={heroReady} />
          <AboutSection />
          <ProjectsSection onSelectProject={setSelectedProject} />
          <TechStackSection />
          <EducationCertsSection />
          <LeadershipSection />
          <BeyondCodeSection />
        </main>

        <ContactFooter />

        <CaseStudyModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onSelectProject={setSelectedProject}
        />
      </div>
    </MotionConfig>
  );
}
