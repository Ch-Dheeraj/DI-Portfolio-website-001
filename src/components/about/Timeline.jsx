import { motion } from 'framer-motion';
import { FadeIn } from '../animation/FadeIn.jsx';
import { BlurReveal } from '../animation/BlurReveal.jsx';
import { timeline } from '../../data/work.js';

export function Timeline() {
  return (
    <div style={{ paddingBottom: 'var(--sp-10)' }}>
      <FadeIn delay={0}>
        <div className="section-label" style={{ marginBottom: 'var(--sp-6)' }}>
          <span className="section-label-line" />
          <span className="section-label-text">Timeline</span>
        </div>
      </FadeIn>

      <BlurReveal delay={0.1}>
        <h3 className="heading-sub" style={{ marginBottom: 'var(--sp-8)', color: 'var(--steel-gray)', fontWeight: 300 }}>
          A map, not a resume.
        </h3>
      </BlurReveal>

      <div className="timeline">
        {timeline.map((item, i) => (
          <motion.div
            key={i}
            className={`timeline-item ${item.current ? 'current' : ''}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{
              duration: 0.6,
              delay: i * 0.1,
              ease: [0.25, 0.1, 0.25, 1],
            }}
            style={{ paddingBottom: 'var(--sp-6)' }}
          >
            <h4 className="timeline-role" style={{ fontSize: 'var(--text-sub)' }}>{item.role}</h4>
            <p className="timeline-org" style={{ fontSize: 'var(--text-body)', color: 'var(--steel-gray)' }}>{item.org}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
