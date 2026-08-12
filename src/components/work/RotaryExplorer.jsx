import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { projectWheelItems, workDetails } from '../../data/work.js';
import { BlurReveal } from '../animation/BlurReveal.jsx';
import { FadeIn } from '../animation/FadeIn.jsx';

// Positions items in a circle using HTML divs
function RotaryWheel({ items, activeIndex, onSelect }) {
  const total = items.length;
  const radius = 180; // px from center

  return (
    <div
      style={{
        position: 'relative',
        width: 480,
        height: 480,
        margin: '0 auto',
      }}
      role="group"
      aria-label="Work explorer wheel"
    >
      {/* Outer ring SVG underlay */}
      <svg
        width="480"
        height="480"
        viewBox="0 0 480 480"
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
        aria-hidden="true"
      >
        <circle cx="240" cy="240" r={radius} fill="none" stroke="rgba(69,76,86,0.1)" strokeWidth="1" />
        <circle cx="240" cy="240" r={64} fill="none" stroke="rgba(69,76,86,0.06)" strokeWidth="1" />
        {/* Active position marker — top */}
        <circle cx="240" cy={240 - radius} r={5} fill="var(--accent-gold)" />
      </svg>

      {/* Center label */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          textAlign: 'center',
          pointerEvents: 'none',
        }}
      >
        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize: 9,
          fontWeight: 600,
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          color: 'var(--steel-gray)',
        }}>
          EXPLORER
        </p>
      </div>

      {/* Wheel items — HTML divs positioned by angle */}
      {items.map((item, i) => {
        // Offset so active item is at top (-90 deg), rotate by index
        const baseAngle = -90 + (i / total) * 360;
        const offsetAngle = baseAngle - (activeIndex / total) * 360;
        const rad = (offsetAngle * Math.PI) / 180;
        const x = 240 + Math.cos(rad) * radius;
        const y = 240 + Math.sin(rad) * radius;
        const isActive = i === activeIndex;

        return (
          <motion.div
            key={item.id}
            style={{
              position: 'absolute',
              left: x,
              top: y,
              transform: 'translate(-50%, -50%)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 5,
              cursor: 'none',
              zIndex: isActive ? 2 : 1,
            }}
            animate={{ x: 0, y: 0 }}
            transition={{ type: 'spring', stiffness: 180, damping: 22 }}
            onClick={() => onSelect(i)}
            role="button"
            aria-label={item.label}
            aria-pressed={isActive}
            tabIndex={0}
            onKeyDown={e => e.key === 'Enter' && onSelect(i)}
          >
            <motion.div
              style={{
                width: isActive ? 52 : 44,
                height: isActive ? 52 : 44,
                borderRadius: '50%',
                background: isActive ? 'var(--accent-gold)' : 'white',
                border: `1.5px solid ${isActive ? 'var(--accent-gold)' : 'rgba(69,76,86,0.15)'}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: isActive
                  ? '0 4px 16px rgba(226,162,60,0.35)'
                  : '0 2px 8px rgba(13,13,13,0.06)',
                transition: 'all 0.4s cubic-bezier(0.34,1.56,0.64,1)',
              }}
              animate={{
                scale: isActive ? 1 : 0.9,
              }}
              transition={{ type: 'spring', stiffness: 300, damping: 22 }}
            >
              <item.Icon
                size={isActive ? 22 : 18}
                color={isActive ? 'white' : 'var(--steel-gray)'}
                strokeWidth={1.5}
                style={{ transition: 'all 0.3s ease' }}
              />
            </motion.div>

            <span style={{
              fontFamily: 'var(--font-body)',
              fontSize: 9,
              fontWeight: 600,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: isActive ? 'var(--black)' : 'var(--steel-gray)',
              whiteSpace: 'nowrap',
              transition: 'color 0.3s ease',
            }}>
              {item.label}
            </span>
          </motion.div>
        );
      })}
    </div>
  );
}

// Detail Panel
function DetailPanel({ item }) {
  const detail = workDetails[item.id] || {};
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={item.id}
        className="detail-panel"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -12 }}
        transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
      >
        {/* Placeholder image area */}
        <div className="detail-panel-placeholder">
          <item.Icon size={48} strokeWidth={1} color="var(--steel-gray)" style={{ opacity: 0.2 }} />
        </div>

        <BlurReveal>
          <h3 className="heading-sub" style={{ marginBottom: 'var(--sp-4)' }}>
            {detail.title}
          </h3>
        </BlurReveal>

        <FadeIn delay={0.1}>
          <p className="body-text" style={{ maxWidth: 580 }}>
            {detail.description}
          </p>
        </FadeIn>

        {detail.tags && (
          <FadeIn delay={0.2}>
            <div className="detail-tags">
              {detail.tags.map(tag => (
                <span key={tag} className="detail-tag">{tag}</span>
              ))}
            </div>
          </FadeIn>
        )}
      </motion.div>
    </AnimatePresence>
  );
}

export function RotaryExplorer() {
  const [activeIndex, setActiveIndex] = useState(0);

  const items = projectWheelItems;
  const activeItem = items[activeIndex];

  const handleSelect = useCallback((i) => {
    setActiveIndex(i);
  }, []);

  return (
    <div id="work" style={{ padding: 'var(--sp-12) 0' }}>
      <div className="container">
        {/* Landing */}
        <div className="work-landing">
          <FadeIn delay={0}>
            <p className="work-eyebrow">Work</p>
          </FadeIn>
          <BlurReveal delay={0.1}>
            <h2 className="work-tagline">
              Building not just products,<br />
              <strong>but systems.</strong>
            </h2>
          </BlurReveal>
        </div>

        {/* Wheel */}
        <div style={{ marginBottom: 'var(--sp-4)' }}>
          <RotaryWheel
            items={items}
            activeIndex={activeIndex}
            onSelect={handleSelect}
          />
        </div>

        {/* Dot navigation */}
        <FadeIn delay={0.3}>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 'var(--sp-2)', marginBottom: 'var(--sp-4)' }}>
            {items.map((item, i) => (
              <button
                key={item.id}
                onClick={() => handleSelect(i)}
                style={{
                  width: i === activeIndex ? 20 : 6,
                  height: 6,
                  borderRadius: 3,
                  background: i === activeIndex ? 'var(--accent-gold)' : 'rgba(69,76,86,0.2)',
                  border: 'none',
                  padding: 0,
                  cursor: 'none',
                  transition: 'all 0.3s ease',
                }}
                aria-label={`Select ${item.label}`}
                aria-pressed={i === activeIndex}
              />
            ))}
          </div>
        </FadeIn>

        {/* Detail Panel */}
        <DetailPanel key={activeIndex} item={activeItem} />
      </div>
    </div>
  );
}
