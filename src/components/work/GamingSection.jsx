import { motion } from 'framer-motion';
import { gamingDetails } from '../../data/work.js';
import { ScrollReveal } from '../animation/ScrollReveal.jsx';

export function GamingSection() {
  const sing = gamingDetails.singularityLab;

  return (
    <section 
      id="gaming" 
      style={{ 
        backgroundColor: 'var(--black)', 
        color: 'var(--white)', 
        padding: 'var(--sp-8) 0', 
        borderTop: '1px solid rgba(255,255,255,0.06)',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Immersive subtle ambient background glow */}
      <div style={{
        position: 'absolute',
        bottom: 0, left: 0,
        width: '300px', height: '300px',
        background: 'radial-gradient(circle, rgba(226,162,60,0.06) 0%, transparent 80%)',
        pointerEvents: 'none'
      }} />

      <div className="container">
        <ScrollReveal type="title" delay={0}>
          <div className="section-label" style={{ marginBottom: 'var(--sp-6)' }}>
            <span className="section-label-line" style={{ backgroundColor: 'rgba(255,255,255,0.2)' }} />
            <span className="section-label-text" style={{ color: 'var(--white)' }}>Gaming &amp; Interactive Experiences</span>
          </div>
        </ScrollReveal>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 'var(--sp-8)', alignItems: 'center' }}>
          <div>
            <ScrollReveal type="title" delay={0.1}>
              <h2 className="heading-section" style={{ color: 'var(--white)', marginBottom: 'var(--sp-3)', textTransform: 'uppercase' }}>
                {sing.title}
              </h2>
            </ScrollReveal>
            <ScrollReveal type="paragraph" delay={0.2}>
              <p className="body-text" style={{ color: 'rgba(255,255,255,0.5)', fontSize: 12, lineHeight: 1.5, marginBottom: 'var(--sp-4)', fontStyle: 'italic' }}>
                {sing.briefing}
              </p>
              <p className="body-text" style={{ color: 'rgba(255,255,255,0.85)', fontSize: 14, lineHeight: 1.6 }}>
                {sing.description}
              </p>
            </ScrollReveal>
          </div>

          <div>
            {/* Immersive zooming media container */}
            <ScrollReveal type="scale-in" delay={0.3} style={{ marginBottom: 'var(--sp-4)', borderRadius: 'var(--radius-lg)', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.1)' }}>
              <motion.div
                initial={{ scale: 1.15 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  height: '220px',
                  background: 'linear-gradient(135deg, #1f1f1f 0%, #0d0d0d 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative'
                }}
              >
                <div style={{ position: 'absolute', inset: 0, opacity: 0.2, background: 'radial-gradient(circle, var(--accent-gold) 0%, transparent 70%)' }} />
                <span style={{ fontSize: 12, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', fontWeight: 600 }}>
                  Singularity Lab Console
                </span>
              </motion.div>
            </ScrollReveal>

            <ScrollReveal type="fade-up" delay={0.4}>
              <h4 className="heading-sub" style={{ color: 'rgba(255,255,255,0.5)', fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 'var(--sp-3)' }}>
                Gaming QA &amp; Playtest Validation
              </h4>
              <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                {sing.tags.map(tag => (
                  <span 
                    key={tag} 
                    className="detail-tag" 
                    style={{ 
                      fontSize: 10, 
                      padding: '3px 8px', 
                      color: 'var(--white)', 
                      borderColor: 'rgba(255,255,255,0.2)',
                      background: 'rgba(255,255,255,0.05)'
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
