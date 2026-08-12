import { motion } from 'framer-motion';
import { BlurReveal } from '../animation/BlurReveal.jsx';

const lines = [
  { text: 'Still', style: 'normal' },
  { text: 'exploring.', style: 'bold' },
  { text: 'Still', style: 'normal' },
  { text: 'building.', style: 'bold' },
  { text: 'Still connecting', style: 'normal' },
  { text: 'ideas.', style: 'bold' },
];

export function FutureSection() {
  return (
    <section
      id="future"
      className="future-section"
      aria-label="Future — vision"
    >
      <div className="container">
        <div className="future-text">
          <motion.div
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.05em' }}
          >
            {lines.map((line, i) => (
              <motion.span
                key={i}
                className="future-line"
                style={{ fontWeight: line.style === 'bold' ? 800 : 200 }}
                initial={{ opacity: 0, y: 28, filter: 'blur(10px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{
                  duration: 0.9,
                  delay: i * 0.12,
                  ease: [0.25, 0.1, 0.25, 1],
                }}
              >
                {line.text}
              </motion.span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
