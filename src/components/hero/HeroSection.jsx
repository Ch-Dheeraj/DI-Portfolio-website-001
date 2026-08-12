import { motion, useScroll, useTransform } from 'framer-motion';
import { PortraitShuffle } from './PortraitShuffle.jsx';
import { heroDetails } from '../../data/work.js';
import { ScrollHint } from './ScrollHint.jsx';
import { Scroll3DTilt } from '../animation/Scroll3DTilt.jsx';

const transition = {
  duration: 0.8,
  ease: [0.22, 1, 0.36, 1]
};

export function HeroSection() {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, 80]);
  const opacity = useTransform(scrollY, [0, 600], [1, 0]);

  return (
    <section id="home" className="hero-section" aria-label="Hero — Identity" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center' }}>
      <div className="container">
        <div className="hero-split-layout">
          {/* Left side: Name */}
          <div className="hero-left-text">
            <motion.p 
              className="hero-name-label"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...transition, delay: 0.2 }}
            >
              Chava Veera Bhadra
            </motion.p>
            <motion.h1 
              className="hero-huge-title"
              style={{ color: 'var(--accent-gold)' }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...transition, delay: 0.3 }}
            >
              Dheeraj
            </motion.h1>
          </div>

          {/* Central Shuffling Portrait Card with 3D Scroll Tilt Animation */}
          <motion.div style={{ y, opacity, width: 'auto' }}>
            <Scroll3DTilt intensity={1.2}>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ ...transition, delay: 0.4 }}
              >
                <PortraitShuffle />
              </motion.div>
            </Scroll3DTilt>
          </motion.div>

          {/* Right side: Generalist and Statement */}
          <div className="hero-right-text">
            <motion.h1 
              className="hero-huge-title"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...transition, delay: 0.3 }}
            >
              Generalist
            </motion.h1>
            <motion.p 
              className="hero-desc-label" 
              style={{ fontWeight: 600, color: 'var(--accent-gold)' }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...transition, delay: 0.5 }}
            >
              {heroDetails.intersection}
            </motion.p>
            <motion.p 
              className="hero-desc-label" 
              style={{ fontSize: 13, marginTop: 'var(--sp-2)' }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...transition, delay: 0.6 }}
            >
              {heroDetails.description}
            </motion.p>
            
            {/* Buttons */}
            <motion.div 
              className="hero-buttons"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...transition, delay: 0.7 }}
            >
              <button onClick={() => scrollTo('selected-work')} className="btn-primary">
                View Work
              </button>
              <a href={heroDetails.linkedinUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                LinkedIn
              </a>
            </motion.div>
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.5 }}
      >
        <ScrollHint />
      </motion.div>
    </section>
  );
}
