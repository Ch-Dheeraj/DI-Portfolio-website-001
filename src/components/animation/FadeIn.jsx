import { motion } from 'framer-motion';

export function FadeIn({ children, delay = 0, y = 36, className = '' }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, rotateX: 12 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{
        duration: 0.85,
        delay,
        ease: [0.16, 1, 0.3, 1], // Smooth easeOutExpo
      }}
      style={{ transformOrigin: 'top center', backfaceVisibility: 'hidden' }}
    >
      {children}
    </motion.div>
  );
}

export function FadeInImmediate({ children, delay = 0, y = 36, className = '' }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, rotateX: 12 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{
        duration: 0.85,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      style={{ transformOrigin: 'top center', backfaceVisibility: 'hidden' }}
    >
      {children}
    </motion.div>
  );
}
