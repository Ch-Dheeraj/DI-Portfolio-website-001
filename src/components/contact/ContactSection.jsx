import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Linkedin, Phone } from 'lucide-react';
import { ScrollReveal } from '../animation/ScrollReveal.jsx';

const links = [
  {
    id: 'linkedin',
    icon: Linkedin,
    label: 'LinkedIn',
    sub: 'veera-bhadra-dheeraj-chava-2a4649258',
    href: 'https://www.linkedin.com/in/veera-bhadra-dheeraj-chava-2a4649258/',
    action: 'link'
  },
  {
    id: 'phone',
    icon: Phone,
    label: 'Phone',
    sub: '+91 9133665157',
    href: 'tel:+919133665157',
    action: 'link'
  },
  {
    id: 'email',
    icon: Mail,
    label: 'Email',
    sub: 'veerabhadradheerajchava@gmail.com',
    href: 'mailto:veerabhadradheerajchava@gmail.com',
    copyValue: 'veerabhadradheerajchava@gmail.com',
    action: 'copy'
  }
];

export function ContactSection() {
  const [toast, setToast] = useState('');

  const handleClick = async (link) => {
    if (link.action === 'copy' && link.copyValue) {
      try {
        await navigator.clipboard.writeText(link.copyValue);
        setToast('Email copied to clipboard');
        setTimeout(() => setToast(''), 2500);
      } catch {
        setToast('Copy failed');
        setTimeout(() => setToast(''), 2000);
      }
    } else if (link.href && link.href !== '#') {
      if (link.href.startsWith('tel:')) {
        window.location.href = link.href;
      } else {
        window.open(link.href, '_blank', 'noopener,noreferrer');
      }
    }
  };

  return (
    <section id="contact" style={{ padding: 'var(--sp-12) 0', borderTop: '1px solid rgba(13,13,13,0.06)' }} aria-label="Contact">
      <div className="container">
        <ScrollReveal type="title" delay={0}>
          <h2 className="contact-headline" style={{ textTransform: 'uppercase', marginBottom: 'var(--sp-6)' }}>
            Let's build<br />
            something<br />
            meaningful.
          </h2>
        </ScrollReveal>

        <ScrollReveal type="paragraph" delay={0.1}>
          <p className="body-text" style={{ fontSize: 15, lineHeight: 1.6, maxWidth: '650px', marginBottom: 'var(--sp-6)', opacity: 0.85 }}>
            I'm always interested in collaborating on products, startups, research, AI systems, creative initiatives, and multidisciplinary projects.
            Whether you're building something from scratch, improving an existing product, or simply looking to exchange ideas, I'd love to connect.
          </p>
        </ScrollReveal>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 'var(--sp-4)', marginTop: 'var(--sp-6)' }} role="list">
          {links.map((link, i) => (
            <ScrollReveal key={link.id} type="card" delay={i * 0.08}>
              <motion.div
                role="listitem"
                onClick={() => handleClick(link)}
                tabIndex={0}
                onKeyDown={e => e.key === 'Enter' && handleClick(link)}
                aria-label={`${link.label}: ${link.sub}`}
                style={{
                  backgroundColor: 'var(--white)',
                  border: '1px solid rgba(13,13,13,0.06)',
                  borderRadius: 'var(--radius-md)',
                  padding: 'var(--sp-4)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 'var(--sp-3)'
                }}
                whileHover={{ y: -4, borderColor: 'var(--accent-gold)', boxShadow: 'var(--shadow-sm)' }}
                transition={{ type: 'spring', stiffness: 350, damping: 25 }}
              >
                <link.icon style={{ width: '20px', height: '20px', color: 'var(--accent-gold)' }} aria-hidden="true" />
                <div>
                  <p className="heading-sub" style={{ fontSize: 16, margin: 0 }}>{link.label}</p>
                  <p className="body-text" style={{ fontSize: 11, margin: 0, opacity: 0.6 }}>{link.sub}</p>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {/* Copy toast */}
      <div
        className={`copy-toast ${toast ? 'show' : ''}`}
        role="status"
        aria-live="polite"
      >
        {toast}
      </div>
    </section>
  );
}
