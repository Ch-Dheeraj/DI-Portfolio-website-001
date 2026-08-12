import { motion } from 'framer-motion';

const defaultTransition = {
  duration: 0.8,
  ease: [0.22, 1, 0.36, 1]
};

export function ScrollReveal({
  children,
  type = 'fade-up', // 'fade-up', 'title', 'paragraph', 'card', 'startup-card', 'scale-in'
  delay = 0,
  className = '',
  style = {}
}) {
  const getVariants = () => {
    switch (type) {
      case 'title':
        return {
          hidden: { opacity: 0, y: 40 },
          visible: { opacity: 1, y: 0 }
        };
      case 'paragraph':
        return {
          hidden: { opacity: 0, filter: 'blur(8px)' },
          visible: { opacity: 1, filter: 'blur(0px)' }
        };
      case 'card':
        return {
          hidden: { opacity: 0, y: 60 },
          visible: { opacity: 1, y: 0 }
        };
      case 'startup-card':
        return {
          hidden: { opacity: 0, y: 50, scale: 0.95 },
          visible: { opacity: 1, y: 0, scale: 1 }
        };
      case 'scale-in':
        return {
          hidden: { opacity: 0, scale: 1.1 },
          visible: { opacity: 1, scale: 1 }
        };
      case 'fade-up':
      default:
        return {
          hidden: { opacity: 0, y: 30 },
          visible: { opacity: 1, y: 0 }
        };
    }
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-5%' }}
      variants={getVariants()}
      transition={{ ...defaultTransition, delay }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  );
}
