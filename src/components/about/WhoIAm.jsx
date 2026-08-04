import { BlurReveal } from '../animation/BlurReveal.jsx';
import { FadeIn } from '../animation/FadeIn.jsx';

export function WhoIAm() {
  return (
    <div className="about-who">
      {/* Portrait side */}
      <FadeIn delay={0.1}>
        <img
          src="/photos/portrait2.png"
          alt="Chava Dheeraj"
          className="about-portrait"
          loading="lazy"
        />
      </FadeIn>

      {/* Text side */}
      <div>
        <FadeIn delay={0}>
          <div className="section-label">
            <span className="section-label-line" />
            <span className="section-label-text">About</span>
          </div>
        </FadeIn>

        <BlurReveal delay={0.1}>
          <h2 className="heading-section" style={{ marginBottom: 'var(--sp-6)' }}>
            I think in systems.<br />I build across disciplines.
          </h2>
        </BlurReveal>

        <FadeIn delay={0.2}>
          <p className="body-text" style={{ maxWidth: 480 }}>
            I am a multidisciplinary generalist who operates equally comfortably
            in product strategy, technology, operations, design, research, and community.
            This is not because I lack depth, but because the most interesting problems live
            at the intersections of all these things.
          </p>
        </FadeIn>
      </div>
    </div>
  );
}
