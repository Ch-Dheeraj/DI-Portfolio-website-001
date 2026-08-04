import { motion } from 'framer-motion';
import { homeOfLeadersDetails } from '../../data/work.js';
import { ScrollReveal } from '../animation/ScrollReveal.jsx';

export function HomeOfLeadersSection() {
  return (
    <section id="home-of-leaders" style={{ padding: 'var(--sp-10) 0', borderTop: '1px solid rgba(13,13,13,0.06)', overflow: 'hidden' }}>
      <div className="container">
        <ScrollReveal type="title" delay={0}>
          <div className="section-label" style={{ marginBottom: 'var(--sp-6)' }}>
            <span className="section-label-line" />
            <span className="section-label-text">Ecosystem</span>
          </div>
        </ScrollReveal>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: 'var(--sp-8)',
          alignItems: 'start'
        }}>
          {/* Left Column: Title & Focus */}
          <div>
            <ScrollReveal type="title" delay={0.1}>
              <h2 className="heading-section" style={{ marginBottom: 'var(--sp-2)', textTransform: 'uppercase' }}>
                {homeOfLeadersDetails.title}
              </h2>
              <p style={{ fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--accent-gold)', fontWeight: 600, marginBottom: 'var(--sp-6)' }}>
                {homeOfLeadersDetails.subtitle}
              </p>
            </ScrollReveal>

            <ScrollReveal type="fade-up" delay={0.2}>
              <h3 className="heading-sub" style={{ fontSize: 15, marginBottom: 'var(--sp-2)', textTransform: 'uppercase', color: 'var(--black)', fontWeight: 700 }}>
                Ecosystem Focus
              </h3>
              <p className="body-text" style={{ fontSize: 13, lineHeight: 1.6, color: 'var(--steel-gray)' }}>
                Empowering the student community through structured leadership initiatives, professional mentorship workshops, and creative collaboration opportunities across the campus ecosystem.
              </p>
            </ScrollReveal>
          </div>

          {/* Right Column: Description & Tags */}
          <div>
            <ScrollReveal type="paragraph" delay={0.2}>
              <p className="body-text" style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 'var(--sp-6)' }}>
                {homeOfLeadersDetails.description}
              </p>
            </ScrollReveal>

            <ScrollReveal type="card" delay={0.3}>
              <h4 className="heading-sub" style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'rgba(13,13,13,0.4)', marginBottom: 'var(--sp-3)' }}>
                Contributions & Scope
              </h4>
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                {homeOfLeadersDetails.contributions.map((tag) => (
                  <motion.span
                    key={tag}
                    className="detail-tag"
                    style={{
                      fontSize: 10,
                      padding: '4px 10px',
                      borderRadius: '99px',
                      background: 'var(--white)',
                      border: '1px solid rgba(13,13,13,0.08)',
                      boxShadow: 'var(--shadow-sm)',
                      cursor: 'pointer'
                    }}
                    whileHover={{ scale: 1.04, borderColor: 'var(--accent-gold)' }}
                    transition={{ type: 'spring', stiffness: 350, damping: 20 }}
                  >
                    {tag}
                  </motion.span>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
