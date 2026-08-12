import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export function ScrollHint() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY > 80) setVisible(false);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.div
      className="scroll-hint"
      animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : 10 }}
      transition={{ duration: 0.5, ease: 'easeInOut' }}
      initial={{ opacity: 0 }}
    >
      {/* Bouncing arrow */}
      <motion.span
        className="scroll-hint-arrow"
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden="true"
      >
        ↓
      </motion.span>
      <span className="scroll-hint-text">Scroll</span>
    </motion.div>
  );
}
