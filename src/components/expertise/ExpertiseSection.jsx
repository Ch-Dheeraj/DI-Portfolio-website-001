import { motion } from 'framer-motion';
import { expertiseCategories } from '../../data/work.js';
import { FadeIn } from '../animation/FadeIn.jsx';
import { BlurReveal } from '../animation/BlurReveal.jsx';

export function ExpertiseSection() {
  return (
    <section id="expertise" style={{ padding: 'var(--sp-12) 0', borderTop: '1px solid rgba(13,13,13,0.06)' }}>
      <div className="container">
        <FadeIn delay={0}>
          <div className="section-label" style={{ marginBottom: 'var(--sp-6)' }}>
            <span className="section-label-line" />
            <span className="section-label-text">Skills</span>
          </div>
        </FadeIn>

        <BlurReveal delay={0.1}>
          <h2 className="heading-section" style={{ marginBottom: 'var(--sp-8)', textTransform: 'uppercase' }}>
            Expertise
          </h2>
        </BlurReveal>

        {/* Premium Grid Layout */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: 'var(--sp-5)'
        }}>
          {expertiseCategories.map((cat, i) => (
            <FadeIn key={cat.id} delay={i * 0.04}>
              <motion.div
                style={{
                  backgroundColor: 'var(--white)',
                  border: '1px solid rgba(13, 13, 13, 0.06)',
                  borderRadius: 'var(--radius-md)',
                  padding: 'var(--sp-5)',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  boxShadow: 'var(--shadow-sm)',
                  position: 'relative'
                }}
                whileHover={{
                  y: -6,
                  borderColor: 'var(--accent-gold)',
                  boxShadow: '0 12px 30px rgba(226, 162, 60, 0.06)'
                }}
                transition={{ type: 'spring', stiffness: 350, damping: 25 }}
              >
                {/* Category Header */}
                <h3 className="heading-sub" style={{
                  fontSize: 16,
                  color: 'var(--black)',
                  marginBottom: 'var(--sp-4)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}>
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--accent-gold)' }} />
                  {cat.title}
                </h3>

                {/* Skills tags */}
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginTop: 'auto' }}>
                  {cat.skills.map(skill => (
                    <span
                      key={skill}
                      className="detail-tag"
                      style={{
                        fontSize: 10,
                        padding: '3px 8px',
                        background: 'rgba(226,162,60,0.02)',
                        borderColor: 'rgba(226,162,60,0.12)',
                        color: 'var(--steel-gray)'
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
