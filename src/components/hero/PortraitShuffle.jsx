import { useState } from 'react';
import { motion } from 'framer-motion';

export function PortraitShuffle() {
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isFlipped, setIsFlipped] = useState(false);

  const handleMouseMove = (e) => {
    const { currentTarget, clientX, clientY } = e;
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    const x = ((clientX - left) / width - 0.5) * 6; // max 3px movement in each direction
    const y = ((clientY - top) / height - 0.5) * 6;
    setCoords({ x, y });
  };

  const handleMouseLeave = () => {
    setCoords({ x: 0, y: 0 });
  };

  return (
    <div
      className="portrait-card-wrapper"
      style={{
        perspective: 1200,
        cursor: 'pointer'
      }}
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => {
        setIsFlipped(false);
        handleMouseLeave();
      }}
      onMouseMove={handleMouseMove}
      role="button"
      aria-label="Interactive portrait card. Hover to flip, showing Yin & Yang symbol on the back."
    >
      <motion.div
        className="portrait-container"
        style={{
          transformStyle: 'preserve-3d',
          position: 'relative',
          width: '100%',
          height: '100%',
          overflow: 'visible'
        }}
        animate={{
          // On reload or revisit, does a complete 360 spin; on hover, flips to the back (180deg)
          rotateY: isFlipped ? 180 : [0, 180, 360]
        }}
        transition={{
          type: 'spring',
          stiffness: 100,
          damping: 20,
          mass: 0.8
        }}
      >
        {/* Front Side: Portrait */}
        <div style={{
          position: 'absolute',
          inset: 0,
          backfaceVisibility: 'hidden',
          borderRadius: 'var(--radius-lg)',
          overflow: 'hidden',
          backgroundColor: 'var(--white)',
          border: '1px solid rgba(13,13,13,0.06)',
          boxShadow: 'var(--shadow-lg)'
        }}>
          <motion.img
            src="/photos/portrait0.png"
            alt="Portrait of Chava Veera Bhadra Dheeraj"
            className="portrait-image"
            animate={{
              x: isFlipped ? 0 : coords.x,
              y: isFlipped ? 0 : coords.y
            }}
            transition={{ type: 'spring', stiffness: 200, damping: 25 }}
            loading="eager"
            draggable={false}
            style={{ 
              position: 'absolute',
              top: '20px',
              right: '20px',
              bottom: '20px',
              left: '20px',
              width: 'calc(100% - 40px)',
              height: 'calc(100% - 40px)',
              objectFit: 'cover',
              border: '1.5px solid var(--accent-gold)',
              borderRadius: 'var(--radius-md)'
            }}
          />
        </div>

        {/* Back Side: Yin & Yang with Gold (#E2A23C) and Black */}
        <div style={{
          position: 'absolute',
          inset: 0,
          backfaceVisibility: 'hidden',
          transform: 'rotateY(180deg)',
          borderRadius: 'var(--radius-lg)',
          overflow: 'hidden',
          backgroundColor: 'var(--white)',
          border: '1px solid rgba(13,13,13,0.06)',
          boxShadow: 'var(--shadow-lg)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '20px'
        }}>
          {/* Gold boundary margin line */}
          <div style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            bottom: '20px',
            left: '20px',
            border: '1.5px solid var(--accent-gold)',
            borderRadius: 'var(--radius-md)',
            pointerEvents: 'none'
          }} />

          <svg viewBox="0 0 200 200" style={{ width: '60%', height: '60%', transform: 'rotate(-45deg)', position: 'relative', zIndex: 1 }}>
            {/* Outer circle base - Gold (#E2A23C) */}
            <circle cx="100" cy="100" r="95" fill="#E2A23C" />
            
            {/* Right half teardrop - Black (#0D0D0D) */}
            <path d="M100 5 A95 95 0 0 1 100 195 A47.5 47.5 0 0 1 100 100 A47.5 47.5 0 0 0 100 5" fill="#0D0D0D" />
            
            {/* Small dots: black dot inside the gold teardrop (top center of left half) */}
            <circle cx="100" cy="52.5" r="14" fill="#0D0D0D" />
            
            {/* Gold dot inside the black teardrop (bottom center of right half) */}
            <circle cx="100" cy="147.5" r="14" fill="#E2A23C" />
          </svg>
        </div>
      </motion.div>
    </div>
  );
}
