import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export function CustomCursor() {
  const [state, setState] = useState('default'); // 'default' | 'hover' | 'label'
  const [label, setLabel] = useState('');

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Smooth trailing spring physics matching high-end Framer templates
  const springConfig = { damping: 30, stiffness: 240, mass: 0.6 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const move = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const onEnter = (e) => {
      const el = e.target.closest('[data-cursor]');
      if (el) {
        const type = el.dataset.cursor;
        if (type) {
          setState('label');
          setLabel(type);
        } else {
          setState('hover');
        }
      } else if (
        e.target.closest('button') ||
        e.target.closest('a') ||
        e.target.closest('[role="button"]') ||
        e.target.closest('[tabindex]')
      ) {
        setState('hover');
      }
    };

    const onLeave = (e) => {
      if (!e.relatedTarget || !document.body.contains(e.relatedTarget)) {
        setState('default');
        setLabel('');
        return;
      }
      const el = e.relatedTarget.closest('[data-cursor]');
      const isInteractive =
        e.relatedTarget.closest('button') ||
        e.relatedTarget.closest('a') ||
        e.relatedTarget.closest('[role="button"]') ||
        e.relatedTarget.closest('[tabindex]');

      if (!el && !isInteractive) {
        setState('default');
        setLabel('');
      }
    };

    window.addEventListener('mousemove', move);
    document.addEventListener('mouseover', onEnter);
    document.addEventListener('mouseout', onLeave);

    return () => {
      window.removeEventListener('mousemove', move);
      document.removeEventListener('mouseover', onEnter);
      document.removeEventListener('mouseout', onLeave);
    };
  }, [mouseX, mouseY]);

  return (
    <>
      <motion.div
        className={`cursor ${state === 'hover' ? 'hover' : ''} ${state === 'label' ? 'label-mode' : ''}`}
        aria-hidden="true"
        style={{
          position: 'fixed',
          left: 0,
          top: 0,
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
          pointerEvents: 'none',
          zIndex: 9999,
          willChange: 'transform',
        }}
      />
      <motion.div
        className={`cursor-label ${state === 'label' && label ? 'visible' : ''}`}
        aria-hidden="true"
        style={{
          position: 'fixed',
          left: 0,
          top: 0,
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
          pointerEvents: 'none',
          zIndex: 9999,
          willChange: 'transform',
        }}
      >
        {label}
      </motion.div>
    </>
  );
}
