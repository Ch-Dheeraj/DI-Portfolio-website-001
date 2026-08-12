import { motion } from 'framer-motion';
import { projectXDetails } from '../../data/work.js';
import { ScrollReveal } from '../animation/ScrollReveal.jsx';

export function ProjectXSection() {
  return (
    <section id="project-x" style={{ padding: 'var(--sp-8) 0', borderTop: '1px solid rgba(13,13,13,0.06)' }}>
      <div className="container">
        <ScrollReveal type="title" delay={0}>
          <div className="section-label" style={{ marginBottom: 'var(--sp-6)' }}>
            <span className="section-label-line" />
            <span className="section-label-text">Flagship Venture Studio</span>
          </div>
        </ScrollReveal>

        {/* Studio overview */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 'var(--sp-8)', marginBottom: 'var(--sp-8)' }}>
          <div>
            <ScrollReveal type="title" delay={0.1}>
              <h2 className="heading-section" style={{ marginBottom: 'var(--sp-3)', textTransform: 'uppercase' }}>
                {projectXDetails.title}
              </h2>
            </ScrollReveal>
            <ScrollReveal type="paragraph" delay={0.2}>
              <p style={{ fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--accent-gold)', fontWeight: 600, marginBottom: 'var(--sp-4)' }}>
                {projectXDetails.subtitle}
              </p>
              <p className="body-text" style={{ fontSize: 14, lineHeight: 1.6 }}>
                {projectXDetails.description}
              </p>
            </ScrollReveal>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 'var(--sp-4)' }}>
            {projectXDetails.contributions.map((contrib, i) => (
              <ScrollReveal key={contrib.category} type="card" delay={0.1 + i * 0.05}>
                <div style={{
                  backgroundColor: 'var(--white)',
                  border: '1px solid rgba(13,13,13,0.06)',
                  borderRadius: 'var(--radius-md)',
                  padding: 'var(--sp-4)',
                  height: '100%'
                }}>
                  <h4 className="heading-sub" style={{ fontSize: 13, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 'var(--sp-2)', color: 'var(--black)' }}>
                    {contrib.category}
                  </h4>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                    {contrib.items.map(item => (
                      <li key={item} style={{ fontSize: 12, color: 'var(--steel-gray)', marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <span style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'var(--accent-gold)' }} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* Mixed Startup Collaborations Grid inside Project X */}
        <div style={{ marginTop: 'var(--sp-8)', borderTop: '1px dashed rgba(13,13,13,0.08)', paddingTop: 'var(--sp-8)' }}>
          <ScrollReveal type="title" delay={0.1}>
            <h3 className="heading-sub" style={{ fontSize: 20, marginBottom: 'var(--sp-5)', textTransform: 'uppercase', color: 'var(--black)' }}>
              Venture Startup Collaborations
            </h3>
          </ScrollReveal>

          <div className="startup-projects-grid" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(360px, 100%), 1fr))',
            gap: 'var(--sp-4)'
          }}>
            {projectXDetails.projects.map((proj, i) => (
              <ScrollReveal key={proj.name} type="startup-card" delay={0.06 + i * 0.04}>
                <motion.div
                  style={{
                    backgroundColor: 'var(--white)',
                    border: '1px solid rgba(13,13,13,0.06)',
                    borderRadius: 'var(--radius-md)',
                    padding: 'var(--sp-4)',
                    height: '100%',
                    cursor: 'pointer',
                    position: 'relative',
                    overflow: 'hidden'
                  }}
                  whileHover={{
                    y: -8,
                    borderColor: 'var(--accent-gold)',
                    boxShadow: '0 20px 40px rgba(226, 162, 60, 0.06)'
                  }}
                  transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                >
                  <h4 className="heading-sub" style={{ fontSize: 16, marginBottom: '6px' }}>{proj.name}</h4>
                  {proj.description && (
                    <p style={{ fontSize: 11, color: 'var(--accent-gold)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600, marginBottom: '8px' }}>
                      {proj.description}
                    </p>
                  )}
                  <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap', marginTop: 'var(--sp-2)' }}>
                    {proj.tags.map(tag => (
                      <span key={tag} className="detail-tag" style={{ fontSize: 9, padding: '2px 6px', background: 'rgba(13,13,13,0.03)' }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
          
          <ScrollReveal type="fade-up" delay={0.4}>
            <p className="body-text" style={{ 
              marginTop: 'var(--sp-6)', 
              fontSize: 16, 
              color: 'var(--steel-gray)', 
              textAlign: 'center',
              fontWeight: 500
            }}>
              And more, covering different domains to help them with <span style={{ color: 'var(--accent-gold)' }}>Product</span>, <span style={{ color: 'var(--accent-gold)' }}>Research</span>, <span style={{ color: 'var(--accent-gold)' }}>Operations</span>, <span style={{ color: 'var(--accent-gold)' }}>Design</span>, <span style={{ color: 'var(--accent-gold)' }}>Testing</span>, <span style={{ color: 'var(--accent-gold)' }}>AI</span>, and <span style={{ color: 'var(--accent-gold)' }}>Venture Building</span>.
            </p>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
