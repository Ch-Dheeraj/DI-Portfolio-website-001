import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';

// Background
import { TechnicalBackground } from './components/background/TechnicalBackground.jsx';

// Navigation
import { TopNavCapsule } from './components/navigation/TopNavCapsule.jsx';
import { ScrollProgress } from './components/navigation/ScrollProgress.jsx';

// UI
import { LoadingScreen } from './components/ui/LoadingScreen.jsx';

// Hero
import { HeroSection } from './components/hero/HeroSection.jsx';

// About
import { AboutSection } from './components/about/AboutSection.jsx';

// Work / Portfolio sections
import { SelectedWorkSection } from './components/work/SelectedWorkSection.jsx';
import { ProjectXSection } from './components/work/ProjectXSection.jsx';
import { HomeOfLeadersSection } from './components/work/HomeOfLeadersSection.jsx';
import { CreativeStudioSection } from './components/work/CreativeStudioSection.jsx';
import { CommunitiesPlatformsSection } from './components/work/CommunitiesPlatformsSection.jsx';
import { GamingSection } from './components/work/GamingSection.jsx';

// Expertise
import { ExpertiseSection } from './components/expertise/ExpertiseSection.jsx';

// Contact
import { ContactSection } from './components/contact/ContactSection.jsx';

// ─── Section IDs for IntersectionObserver ────────────────────
const SECTIONS = [
  'home', 'about', 'selected-work', 'project-x', 'home-of-leaders', 
  'creative-studio', 'communities-platforms', 'gaming', 'expertise', 'contact'
];

export default function App() {
  const [loading, setLoading] = useState(() => {
    return !sessionStorage.getItem('visited');
  });
  const [loaded, setLoaded] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [activeChapter, setActiveChapter] = useState('home');

  const handleLoadComplete = () => {
    sessionStorage.setItem('visited', '1');
    setLoading(false);
    setTimeout(() => setLoaded(true), 50);
  };

  useEffect(() => {
    if (!loading) setLoaded(true);
  }, [loading]);

  useEffect(() => {
    const observers = [];
    SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id);
            // Map chapters to simplify bg shifts
            if (['home', 'about'].includes(id)) {
              setActiveChapter('home');
            } else if (['selected-work', 'project-x', 'home-of-leaders', 'creative-studio', 'communities-platforms', 'gaming'].includes(id)) {
              setActiveChapter('work');
            } else if (id === 'expertise') {
              setActiveChapter('domains');
            } else {
              setActiveChapter('contact');
            }
          }
        },
        { threshold: 0.2 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach(obs => obs.disconnect());
  }, [loaded]);

  return (
    <>
      {/* Scroll Progress */}
      <ScrollProgress />

      {/* Background — chapter-aware */}
      <TechnicalBackground chapter={activeChapter} />

      {/* Top Capsule Navigation Pill */}
      <TopNavCapsule activeSection={activeSection} />

      {/* Loading screen — first visit only */}
      <AnimatePresence>
        {loading && <LoadingScreen onComplete={handleLoadComplete} />}
      </AnimatePresence>

      {/* ═══ MAIN CONTENT ═══════════════════════════════════════ */}
      <main
        style={{
          position: 'relative',
          zIndex: 1,
          opacity: loaded ? 1 : 0,
          transition: 'opacity 0.6s ease',
        }}
      >
        {/* 1. Hero */}
        <HeroSection />

        {/* 2. About Me */}
        <AboutSection />

        {/* 3. Selected Work */}
        <SelectedWorkSection />

        {/* 4. Project X & Startup Collabs */}
        <ProjectXSection />

        {/* 5. Home of Leaders */}
        <HomeOfLeadersSection />

        {/* 6. Creative Studio */}
        <CreativeStudioSection />

        {/* 7. Communities & Platforms */}
        <CommunitiesPlatformsSection />

        {/* 8. Gaming (Singularity Lab SRMAP) */}
        <GamingSection />

        {/* 9. Expertise */}
        <ExpertiseSection />

        {/* 10. Contact */}
        <ContactSection />

        {/* Footer */}
        <footer aria-label="Footer">
          <div className="container footer">
            <p className="footer-copy">
              © Chava Veera Bhadra Dheeraj<br />
              <span style={{ opacity: 0.6, fontSize: 11 }}>Designed with intention. Built for curiosity.</span>
            </p>
            <p className="footer-tagline">Digital Identity</p>
          </div>
        </footer>
      </main>
    </>
  );
}
