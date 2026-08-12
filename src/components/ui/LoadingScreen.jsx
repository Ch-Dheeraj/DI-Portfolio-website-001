import { motion } from 'framer-motion';

export function LoadingScreen({ onComplete }) {
  return (
    <motion.div
      className="loading-screen"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
    >
      <motion.p
        className="loading-name"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.7 }}
      >
        Chava Veera Bhadra Dheeraj
      </motion.p>

      <div className="loading-bar-track">
        <motion.div
          className="loading-bar-fill"
          initial={{ width: '0%' }}
          animate={{ width: '100%' }}
          transition={{ delay: 0.4, duration: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
          onAnimationComplete={onComplete}
        />
      </div>

      <motion.p
        className="caption"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        style={{ letterSpacing: '0.15em', textTransform: 'uppercase' }}
      >
        Digital Identity
      </motion.p>
    </motion.div>
  );
}
