import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

const words = ['technology', 'products', 'systems', 'brands', 'ideas.'];

export function HeroStatement() {
  const [activeWord, setActiveWord] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveWord(prev => (prev + 1) % words.length);
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="hero-statement">
      <motion.p
        className="hero-statement-prefix"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
      >
        Building across
      </motion.p>

      <div
        style={{ height: 'calc(var(--text-hero) * 1.05)', overflow: 'hidden', position: 'relative' }}
        aria-live="polite"
        aria-label={`Building across ${words[activeWord]}`}
      >
        <AnimatePresence mode="wait">
          <motion.span
            key={activeWord}
            className="hero-statement-word"
            initial={{ y: '100%', opacity: 0, filter: 'blur(8px)' }}
            animate={{ y: '0%', opacity: 1, filter: 'blur(0px)' }}
            exit={{ y: '-100%', opacity: 0, filter: 'blur(8px)' }}
            transition={{
              duration: 0.55,
              ease: [0.25, 0.1, 0.25, 1],
            }}
          >
            {words[activeWord]}
          </motion.span>
        </AnimatePresence>
      </div>
    </div>
  );
}
