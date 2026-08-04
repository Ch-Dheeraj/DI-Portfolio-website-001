import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { generateGlyphSet } from '../../data/glyphs.js';

export function GlyphLayer({ chapter = 'home' }) {
  const [glyphs, setGlyphs] = useState([]);
  const prefersReduced = useRef(
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  useEffect(() => {
    setGlyphs(generateGlyphSet(chapter, 10));
  }, [chapter]);

  if (prefersReduced.current) return null;

  return (
    <div
      aria-hidden="true"
      role="presentation"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
        userSelect: 'none',
        overflow: 'hidden',
        opacity: 0.06,
      }}
    >
      {glyphs.map((glyph) => (
        <motion.span
          key={glyph.id}
          style={{
            position: 'absolute',
            left: `${glyph.x}%`,
            top: `${glyph.y}%`,
            fontSize: `${glyph.size}px`,
            fontFamily: 'serif',
            color: '#454C56',
            lineHeight: 1,
            transform: `rotate(${glyph.rotation}deg)`,
            display: 'inline-block',
          }}
          animate={
            prefersReduced.current
              ? {}
              : {
                  x: [0, glyph.driftX, 0],
                  y: [0, glyph.driftY, 0],
                }
          }
          transition={{
            duration: glyph.duration,
            repeat: Infinity,
            ease: 'easeInOut',
            repeatType: 'mirror',
          }}
        >
          {glyph.char}
        </motion.span>
      ))}
    </div>
  );
}
