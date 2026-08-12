import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export function TopNavCapsule({ activeSection }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Determine which nav tab is highlighted based on the detailed active section
  const getActiveTab = () => {
    if (['home', 'about'].includes(activeSection)) return 'about';
    if (['selected-work', 'project-x', 'home-of-leaders', 'creative-studio', 'communities-platforms', 'gaming'].includes(activeSection)) return 'work';
    if (activeSection === 'expertise') return 'skills';
    if (activeSection === 'contact') return 'contact';
    return '';
  };

  const activeTab = getActiveTab();

  const navItems = [
    { id: 'about', label: 'About', target: 'about' },
    { id: 'work', label: 'Work', target: 'selected-work' },
    { id: 'skills', label: 'Skills', target: 'expertise' }
  ];

  return (
    <nav className={`top-nav-capsule ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-capsule-content">
        {/* Left Side: Avatar */}
        <div className="nav-avatar-wrap" onClick={() => scrollTo('home')} role="button" aria-label="Go to Home" tabIndex={0} onKeyDown={e => e.key === 'Enter' && scrollTo('home')}>
          <img src="/photos/portrait0.png" className="nav-avatar" alt="Chava Dheeraj Avatar" />
          <span className="nav-avatar-status-dot" />
        </div>

        {/* Center: Nav links */}
        <div className="nav-links-wrap" role="menubar" style={{ position: 'relative' }}>
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => scrollTo(item.target)}
                className={`nav-link-btn ${isActive ? 'active' : ''}`}
                style={{ 
                  position: 'relative', 
                  padding: '6px 16px',
                  borderRadius: '99px',
                  outline: 'none'
                }}
                role="menuitem"
                aria-label={`Scroll to ${item.label}`}
              >
                <span style={{ position: 'relative', zIndex: 2 }}>{item.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="activeNavPill"
                    className="nav-active-pill"
                    style={{
                      position: 'absolute',
                      inset: 0,
                      backgroundColor: 'rgba(226, 162, 60, 0.08)',
                      border: '1px solid rgba(226, 162, 60, 0.2)',
                      borderRadius: '99px',
                      zIndex: 1
                    }}
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Right Side: Contact CTA */}
        <button
          onClick={() => scrollTo('contact')}
          className="nav-contact-cta"
          aria-label="Scroll to Contact"
        >
          Contact
        </button>
      </div>
    </nav>
  );
}
