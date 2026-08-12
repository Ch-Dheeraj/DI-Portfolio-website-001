import { motion } from 'framer-motion';
import { creativeStudioDetails } from '../../data/work.js';
import { ScrollReveal } from '../animation/ScrollReveal.jsx';
import { Scroll3DTilt } from '../animation/Scroll3DTilt.jsx';

export function CreativeStudioSection() {
  const feat = creativeStudioDetails.featuredProject;

  return (
    <section 
      id="creative-studio" 
      style={{ 
        backgroundColor: 'var(--black)', 
        color: 'var(--white)', 
        padding: 'var(--sp-12) 0', 
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <div className="container">
        <ScrollReveal type="title" delay={0}>
          <div className="section-label" style={{ marginBottom: 'var(--sp-6)' }}>
            <span className="section-label-line" style={{ backgroundColor: 'rgba(255,255,255,0.2)' }} />
            <span className="section-label-text" style={{ color: 'var(--white)' }}>Creative Production</span>
          </div>
        </ScrollReveal>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 'var(--sp-10)', alignItems: 'center' }}>
          <div>
            <ScrollReveal type="title" delay={0.1}>
              <h2 className="heading-section" style={{ color: 'var(--white)', fontSize: 'clamp(36px, 6vw, 72px)', lineHeight: 1.0, marginBottom: 'var(--sp-4)', textTransform: 'uppercase' }}>
                {creativeStudioDetails.title}
              </h2>
            </ScrollReveal>
            <ScrollReveal type="paragraph" delay={0.2}>
              <p className="body-text" style={{ color: 'rgba(255,255,255,0.7)', fontSize: 14, lineHeight: 1.7, marginBottom: 'var(--sp-6)' }}>
                Creative Studio was a <span style={{ color: 'var(--accent-gold)', fontWeight: 600 }}>collaborative initiative operating across Project X and the Home of Leaders ecosystem</span>, focused on building brands, stories, campaigns, and digital experiences. I worked across the complete creative lifecycle—from ideation and strategy to production, execution, distribution, and creative operations—helping transform ideas into engaging visual and multimedia experiences.
              </p>
            </ScrollReveal>

            <ScrollReveal type="fade-up" delay={0.3}>
              <h4 className="heading-sub" style={{ color: 'rgba(255,255,255,0.5)', fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 'var(--sp-3)' }}>
                Scope of Work
              </h4>
              <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                {creativeStudioDetails.contributions.map(tag => (
                  <span 
                    key={tag} 
                    className="detail-tag" 
                    style={{ 
                      fontSize: 10, 
                      padding: '4px 10px', 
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

          <div>
            {/* Cinematic Featured Project: UniTalks */}
            <ScrollReveal type="scale-in" delay={0.3}>
              <Scroll3DTilt intensity={1.1}>
                <motion.div 
                  style={{
                    backgroundColor: 'rgba(255,255,255,0.03)',
                    border: '1.5px solid var(--accent-gold)',
                    borderRadius: 'var(--radius-lg)',
                    padding: 'var(--sp-6)',
                    boxShadow: '0 30px 60px rgba(0,0,0,0.5)',
                    position: 'relative',
                    overflow: 'hidden',
                    width: '100%'
                  }}
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                >
                  {/* Glowing subtle gradient background */}
                  <div style={{
                    position: 'absolute',
                    top: 0, right: 0,
                    width: '120px', height: '120px',
                    background: 'radial-gradient(circle, rgba(226,162,60,0.15) 0%, transparent 70%)',
                    pointerEvents: 'none'
                  }} />

                  <span style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--accent-gold)', fontWeight: 600 }}>
                    Featured Project
                  </span>
                  
                  <h3 className="heading-sub" style={{ color: 'var(--white)', marginTop: '6px', marginBottom: 'var(--sp-3)', fontSize: 'clamp(20px, 2.5vw, 28px)', textTransform: 'uppercase' }}>
                    {feat.name}
                  </h3>
                  
                  <p style={{ fontSize: 13, lineHeight: 1.6, color: 'rgba(255,255,255,0.7)', marginBottom: 'var(--sp-5)' }}>
                    {feat.description}
                  </p>

                  <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                    {feat.tags.map(tag => (
                      <span 
                        key={tag} 
                        className="detail-tag" 
                        style={{ 
                          fontSize: 9, 
                          padding: '3px 8px', 
                          color: 'rgba(255,255,255,0.6)', 
                          borderColor: 'rgba(255,255,255,0.1)',
                          background: 'rgba(255,255,255,0.02)' 
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </Scroll3DTilt>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
