import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BlurReveal } from '../animation/BlurReveal.jsx';
import { FadeIn } from '../animation/FadeIn.jsx';

const domains = [
  {
    word: 'Technology',
    desc: 'I design and build systems that solve real problems, ensuring that we do not just ship features.',
  },
  {
    word: 'Products',
    desc: 'From first principle to shipped version, I think through the whole arc of a product.',
  },
  {
    word: 'Systems',
    desc: 'I find the underlying architecture in any situation and design for the long term.',
  },
  {
    word: 'Research',
    desc: 'Before building, I investigate deeply enough to find key questions that others may have missed.',
  },
  {
    word: 'Design',
    desc: 'I treat aesthetics and function as the same discipline, not two separate tracks.',
  },
  {
    word: 'Strategy',
    desc: 'I help identify the one move that unlocks everything else. Then I execute it.',
  },
  {
    word: 'Automation',
    desc: 'I remove repetitive friction from systems so teams can focus on what actually matters.',
  },
  {
    word: 'Operations',
    desc: 'I build the invisible infrastructure that lets everything else run without breaking.',
  },
  {
    word: 'Communities',
    desc: 'I create spaces where people with overlapping curiosities find each other.',
  },
  {
    word: 'AI',
    desc: 'Building intelligent systems that augment decision making and automate workflows.',
  },
  {
    word: 'Creative Production',
    desc: 'Merging high-fidelity media, editorial art direction, and engineering execution.',
  },
];

export function WhatIDo() {
  const [hovered, setHovered] = useState(null);

  return (
    <div style={{ paddingBottom: 'var(--sp-10)' }}>
      <FadeIn delay={0}>
        <div className="section-label" style={{ marginBottom: 'var(--sp-6)' }}>
          <span className="section-label-line" />
          <span className="section-label-text">What I Do</span>
        </div>
      </FadeIn>

      <BlurReveal delay={0.1}>
        <h3 className="heading-sub" style={{ marginBottom: 'var(--sp-7)', color: 'var(--steel-gray)', fontWeight: 300 }}>
          Not job titles. Actual capabilities.
        </h3>
      </BlurReveal>

      <div className="what-i-do-grid">
        {domains.map((d, i) => (
          <div
            key={d.word}
            className="domain-word"
            style={{ position: 'relative' }}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
            role="button"
            tabIndex={0}
            aria-label={`${d.word}: ${d.desc}`}
            onFocus={() => setHovered(i)}
            onBlur={() => setHovered(null)}
          >
            {d.word}
            <AnimatePresence>
              {hovered === i && (
                <motion.div
                  className="domain-tooltip"
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.97 }}
                  transition={{ duration: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
                >
                  {d.desc}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  );
}
