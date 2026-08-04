import { communitiesPlatforms } from '../../data/work.js';
import { ScrollReveal } from '../animation/ScrollReveal.jsx';
import { Counter } from '../animation/Counter.jsx';

export function CommunitiesPlatformsSection() {
  const conn = communitiesPlatforms.connectSrmap;
  const tex = communitiesPlatforms.uniTex;

  return (
    <section id="communities-platforms" style={{ padding: 'var(--sp-12) 0', borderTop: '1px solid rgba(13,13,13,0.06)' }}>
      <div className="container">
        <ScrollReveal type="title" delay={0}>
          <div className="section-label" style={{ marginBottom: 'var(--sp-6)' }}>
            <span className="section-label-line" />
            <span className="section-label-text">Platforms</span>
          </div>
        </ScrollReveal>

        <ScrollReveal type="title" delay={0.1}>
          <h2 className="heading-section" style={{ marginBottom: 'var(--sp-8)', textTransform: 'uppercase' }}>
            {communitiesPlatforms.title}
          </h2>
        </ScrollReveal>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 'var(--sp-6)', marginBottom: 'var(--sp-8)' }}>
          {/* CONNECT SRMAP */}
          <ScrollReveal type="card" delay={0.1}>
            <div style={{
              backgroundColor: 'var(--white)',
              border: '1px solid rgba(13,13,13,0.06)',
              borderRadius: 'var(--radius-lg)',
              padding: 'var(--sp-5)',
              height: '100%'
            }}>
              <span style={{ fontSize: 9, textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--accent-gold)', fontWeight: 600 }}>
                {conn.subtitle}
              </span>
              <h3 className="heading-sub" style={{ fontSize: 24, marginTop: 'var(--sp-2)', marginBottom: 'var(--sp-3)' }}>
                {conn.title}
              </h3>
              <p className="body-text" style={{ fontSize: 13, lineHeight: 1.6, marginBottom: 'var(--sp-4)' }}>
                {conn.description}
              </p>
              <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap', marginTop: 'var(--sp-3)' }}>
                {conn.tags.map(tag => (
                  <span key={tag} className="detail-tag" style={{ fontSize: 9, padding: '2px 6px' }}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* UniTex */}
          <ScrollReveal type="card" delay={0.2}>
            <div style={{
              backgroundColor: 'var(--white)',
              border: '1px solid rgba(13,13,13,0.06)',
              borderRadius: 'var(--radius-lg)',
              padding: 'var(--sp-5)',
              height: '100%'
            }}>
              <span style={{ fontSize: 9, textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--accent-gold)', fontWeight: 600 }}>
                {tex.subtitle}
              </span>
              <h3 className="heading-sub" style={{ fontSize: 24, marginTop: 'var(--sp-2)', marginBottom: 'var(--sp-3)' }}>
                {tex.title}
              </h3>
              <p className="body-text" style={{ fontSize: 13, lineHeight: 1.6, marginBottom: 'var(--sp-4)' }}>
                {tex.description}
              </p>
              <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap', marginTop: 'var(--sp-3)' }}>
                {tex.tags.map(tag => (
                  <span key={tag} className="detail-tag" style={{ fontSize: 9, padding: '2px 6px' }}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Live Counters */}
        <ScrollReveal type="fade-up" delay={0.3}>
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 'var(--sp-8)',
            padding: 'var(--sp-6) 0',
            borderTop: '1px dashed rgba(13,13,13,0.08)',
            marginTop: 'var(--sp-6)'
          }}>
            <div style={{ textAlign: 'center' }}>
              <span style={{ fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: 800, color: 'var(--accent-gold)', fontFamily: 'var(--font-heading)' }}>
                <Counter target={12600} />+
              </span>
              <p style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--steel-gray)', marginTop: '4px' }}>
                Active Members Connected
              </p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
