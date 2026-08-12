import { aboutDetails } from '../../data/work.js';
import { ScrollReveal } from '../animation/ScrollReveal.jsx';

export function AboutSection() {
  const items = [
    { key: 'whoIAm', data: aboutDetails.whoIAm },
    { key: 'whatIDo', data: aboutDetails.whatIDo },
    { key: 'howIWork', data: aboutDetails.howIWork },
    { key: 'whyGeneralist', data: aboutDetails.whyGeneralist }
  ];

  return (
    <section id="about" style={{ padding: 'var(--sp-12) 0', borderTop: '1px solid rgba(13,13,13,0.06)' }}>
      <div className="container">
        <ScrollReveal type="title" delay={0}>
          <div className="section-label" style={{ marginBottom: 'var(--sp-6)' }}>
            <span className="section-label-line" />
            <span className="section-label-text">About</span>
          </div>
        </ScrollReveal>

        <div className="about-editorial-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: 'var(--sp-6)',
          marginTop: 'var(--sp-6)'
        }}>
          {items.map((item, i) => (
            <ScrollReveal key={item.key} type="paragraph" delay={i * 0.08}>
              <div style={{ padding: 'var(--sp-4)', borderLeft: '2px solid rgba(13,13,13,0.06)' }}>
                <h3 className="heading-sub" style={{ fontSize: 20, marginBottom: 'var(--sp-3)', textTransform: 'uppercase' }}>
                  {item.data.title}
                </h3>
                <p className="body-text" style={{ fontSize: 14, lineHeight: 1.6 }}>
                  {item.data.content}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
