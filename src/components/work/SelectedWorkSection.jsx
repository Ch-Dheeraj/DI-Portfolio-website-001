import { motion } from 'framer-motion';
import { selectedWork } from '../../data/work.js';
import { ScrollReveal } from '../animation/ScrollReveal.jsx';

export function SelectedWorkSection() {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="selected-work" style={{ padding: 'var(--sp-12) 0', borderTop: '1px solid rgba(13,13,13,0.06)' }}>
      <div className="container">
        <ScrollReveal type="title" delay={0}>
          <div className="section-label" style={{ marginBottom: 'var(--sp-6)' }}>
            <span className="section-label-line" />
            <span className="section-label-text">Selected Work</span>
          </div>
        </ScrollReveal>

        <ScrollReveal type="title" delay={0.1}>
          <h2 className="heading-section" style={{ marginBottom: 'var(--sp-8)' }}>
            What I've Built
          </h2>
        </ScrollReveal>

        <div className="work-cards-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: 'var(--sp-5)'
        }}>
          {selectedWork.map((card, i) => (
            <ScrollReveal key={card.id} type="card" delay={i * 0.08}>
              <motion.div
                className="work-card"
                onClick={() => scrollTo(card.id)}
                style={{
                  backgroundColor: 'var(--white)',
                  border: '1px solid rgba(13,13,13,0.08)',
                  borderRadius: 'var(--radius-lg)',
                  padding: 'var(--sp-5)',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  minHeight: '200px',
                  boxShadow: 'var(--shadow-sm)',
                  position: 'relative',
                  overflow: 'hidden'
                }}
                whileHover={{
                  y: -8,
                  scale: 1.01,
                  borderColor: 'var(--accent-gold)',
                  boxShadow: '0 20px 40px rgba(226, 162, 60, 0.08)'
                }}
                transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && scrollTo(card.id)}
              >
                <div>
                  <span style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--accent-gold)', fontWeight: 600 }}>
                    {card.sub}
                  </span>
                  <h3 className="heading-sub" style={{ fontSize: 24, marginTop: 'var(--sp-2)', marginBottom: 'var(--sp-4)' }}>
                    {card.title}
                  </h3>
                </div>

                <div className="work-card-tags" style={{ display: 'flex', gap: 'var(--sp-2)', flexWrap: 'wrap' }}>
                  {card.tags.map(tag => (
                    <span key={tag} className="detail-tag" style={{ fontSize: 10, padding: '3px 8px' }}>
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
