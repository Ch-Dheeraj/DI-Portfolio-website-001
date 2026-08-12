import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Briefcase, Globe, Mail, Compass, X, Menu } from 'lucide-react';

const navItems = [
  { id: 'about',   label: 'About',   Icon: User },
  { id: 'work',    label: 'Work',    Icon: Briefcase },
  { id: 'domains', label: 'Domains', Icon: Globe },
  { id: 'future',  label: 'Future',  Icon: Compass },
  { id: 'contact', label: 'Contact', Icon: Mail },
];

// Positions for the 5 items in an arc (above-left of trigger)
const positions = [
  { angle: 252, dist: 90 },
  { angle: 216, dist: 90 },
  { angle: 180, dist: 90 },
  { angle: 144, dist: 90 },
  { angle: 108, dist: 90 },
];

function getPos(angle, dist) {
  const rad = (angle * Math.PI) / 180;
  return {
    x: Math.cos(rad) * dist,
    y: Math.sin(rad) * dist,
  };
}

export function RadialNav({ activeSection }) {
  const [open, setOpen] = useState(false);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    setOpen(false);
  };

  return (
    <nav
      className="radial-nav"
      aria-label="Site navigation"
      style={{ position: 'fixed', bottom: 32, right: 32, zIndex: 100 }}
    >
      {/* Nav items */}
      <AnimatePresence>
        {open && navItems.map((item, i) => {
          const pos = getPos(positions[i].angle, positions[i].dist);
          const isActive = activeSection === item.id;
          return (
            <motion.div
              key={item.id}
              className={`radial-item ${isActive ? 'active' : ''}`}
              style={{
                position: 'absolute',
                bottom: 0,
                right: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 4,
                cursor: 'none',
              }}
              initial={{ opacity: 0, x: 0, y: 0, scale: 0.6 }}
              animate={{
                opacity: 1,
                x: pos.x - 22,
                y: pos.y - 22,
                scale: 1,
              }}
              exit={{ opacity: 0, x: 0, y: 0, scale: 0.6 }}
              transition={{
                type: 'spring',
                stiffness: 300,
                damping: 22,
                delay: i * 0.05,
              }}
              onClick={() => scrollTo(item.id)}
            >
              <div className="radial-item-btn" style={{ position: 'relative' }}>
                {isActive && <span className="radial-gold-dot" />}
                <item.Icon className="radial-item-icon" />
              </div>
              <span className="radial-item-label">{item.label}</span>
            </motion.div>
          );
        })}
      </AnimatePresence>

      {/* Trigger button */}
      <motion.button
        className="radial-trigger"
        onClick={() => setOpen(!open)}
        aria-label={open ? 'Close navigation' : 'Open navigation'}
        aria-expanded={open}
        whileTap={{ scale: 0.92 }}
        animate={{ rotate: open ? 45 : 0 }}
        transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      >
        {open
          ? <X className="radial-trigger-icon" />
          : <Menu className="radial-trigger-icon" />
        }
      </motion.button>
    </nav>
  );
}
