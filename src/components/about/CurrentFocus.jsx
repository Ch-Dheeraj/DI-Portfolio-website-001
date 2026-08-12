import { BlurReveal } from '../animation/BlurReveal.jsx';
import { FadeIn } from '../animation/FadeIn.jsx';

export function CurrentFocus() {
  return (
    <div className="current-focus">
      <FadeIn delay={0}>
        <p className="focus-label">Currently Exploring</p>
      </FadeIn>

      <BlurReveal delay={0.15}>
        <p className="focus-text">
          <span>AI · </span>Product Systems<br />
          <span>Automation · </span>Human-Centered Technology
        </p>
      </BlurReveal>
    </div>
  );
}
