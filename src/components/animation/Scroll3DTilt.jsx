import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { useRef } from 'react';

export function Scroll3DTilt({ children, intensity = 1 }) {
  const ref = useRef(null);
  
  // Track scroll position of the element through the viewport
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  // Calculate rotations mapping from entering (-1 to 0 progress) to exiting (0 to 1 progress)
  // Maps 0 (start of viewport) to Y-rotation, 0.5 (center) to flat, 1 (end of viewport) to reverse Y-rotation
  const rY = useTransform(scrollYProgress, [0, 0.5, 1], [-12 * intensity, 0, 12 * intensity]);
  const rX = useTransform(scrollYProgress, [0, 0.5, 1], [4 * intensity, 0, -4 * intensity]);
  const scaleVal = useTransform(scrollYProgress, [0, 0.5, 1], [0.96, 1, 0.96]);

  // Apply smooth spring physics to avoid sudden movements during jumps
  const rotateY = useSpring(rY, { stiffness: 90, damping: 25, mass: 0.5 });
  const rotateX = useSpring(rX, { stiffness: 90, damping: 25, mass: 0.5 });
  const scale = useSpring(scaleVal, { stiffness: 90, damping: 25, mass: 0.5 });

  return (
    <div 
      ref={ref} 
      style={{ 
        perspective: 1200,
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
    >
      <motion.div 
        style={{ 
          rotateY, 
          rotateX, 
          scale, 
          transformStyle: 'preserve-3d',
          width: '100%',
          height: '100%'
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}
