import { useState, useEffect, useRef } from 'react';
import { useInView } from 'framer-motion';

export function Counter({ target = 12600, duration = 1.5 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const end = target;
    if (start === end) return;

    const frameRate = 1000 / 60; // 60 FPS
    const totalFrames = Math.round((duration * 1000) / frameRate);
    let frame = 0;

    const timer = setInterval(() => {
      frame++;
      // Ease out quad
      const progress = frame / totalFrames;
      const easedProgress = progress * (2 - progress);
      const currentCount = Math.round(easedProgress * end);

      if (frame >= totalFrames) {
        clearInterval(timer);
        setCount(end);
      } else {
        setCount(currentCount);
      }
    }, frameRate);

    return () => clearInterval(timer);
  }, [inView, target, duration]);

  return <span ref={ref}>{count.toLocaleString()}</span>;
}
