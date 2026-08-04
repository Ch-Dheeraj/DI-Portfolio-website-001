import { motion } from 'framer-motion';
import { FadeIn } from '../animation/FadeIn.jsx';
import { BlurReveal } from '../animation/BlurReveal.jsx';

const steps = [
  {
    num: '01',
    title: 'Observe',
    desc: "I sit with a problem long enough to see what is actually happening, going beyond just the symptoms reported.",
  },
  {
    num: '02',
    title: 'Understand',
    desc: "I ask the question behind the question. Most briefs are descriptions of pain, not definitions of the problem.",
  },
  {
    num: '03',
    title: 'Connect',
    desc: "I find the thread that connects domains, where a pattern from one field unlocks a solution in another.",
  },
  {
    num: '04',
    title: 'Build',
    desc: "I build systems, products, frameworks, teams, and communities, adapting to whatever the problem requires.",
  },
  {
    num: '05',
    title: 'Improve',
    desc: "Nothing ships finished. I stay close to what is built and adjust based on what reality shows.",
  },
  {
    num: '06',
    title: 'Repeat',
    desc: "I apply what I learn to the next problem. Everything compounds.",
  },
];

export function ApproachFlow() {
  return (
    <div style={{ paddingBottom: 'var(--sp-10)' }}>
      <FadeIn delay={0}>
        <div className="section-label" style={{ marginBottom: 'var(--sp-6)' }}>
          <span className="section-label-line" />
          <span className="section-label-text">My Approach</span>
        </div>
      </FadeIn>

      <BlurReveal delay={0.1}>
        <h3 className="heading-sub" style={{ marginBottom: 'var(--sp-8)', color: 'var(--steel-gray)', fontWeight: 300 }}>
          How I work through problems.
        </h3>
      </BlurReveal>

      <div className="approach-flow">
        {steps.map((step, i) => (
          <motion.div
            key={step.num}
            className="approach-step"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{
              duration: 0.6,
              delay: i * 0.08,
              ease: [0.25, 0.1, 0.25, 1],
            }}
          >
            <span className="approach-step-num">{step.num}</span>
            <div className="approach-step-content">
              <h4 className="approach-step-title">{step.title}</h4>
              <p className="approach-step-desc">{step.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
