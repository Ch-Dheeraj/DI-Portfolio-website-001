import { motion } from 'framer-motion';

export function BlurReveal({ children, delay = 0, className = '' }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, filter: 'blur(10px)', y: 28, rotateX: 8 }}
      whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: '-65px' }}
      transition={{
        duration: 0.95,
        delay,
        ease: [0.16, 1, 0.3, 1], // Smooth easeOutExpo
      }}
      style={{ transformOrigin: 'top center', backfaceVisibility: 'hidden' }}
    >
      {children}
    </motion.div>
  );
}

export function BlurRevealImmediate({ children, delay = 0, className = '' }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, filter: 'blur(10px)', y: 28, rotateX: 8 }}
      animate={{ opacity: 1, filter: 'blur(0px)', y: 0, rotateX: 0 }}
      transition={{
        duration: 0.95,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      style={{ transformOrigin: 'top center', backfaceVisibility: 'hidden' }}
    >
      {children}
    </motion.div>
  );
}
