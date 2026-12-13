'use client';
import { motion } from 'motion/react';

const easeOut = [0.22, 1, 0.36, 1];

export default function Reveal({
  children,
  delay = 0,
  duration = 0.55,
  className = '',
  y = 24,
  x = 0,
  variant = 'up',
  once = true,
}) {
  const initial = (() => {
    switch (variant) {
      case 'left':
        return { opacity: 0, x: -32, y: 0 };
      case 'right':
        return { opacity: 0, x: 32, y: 0 };
      case 'scale':
        return { opacity: 0, scale: 0.94, y: 12 };
      case 'fade':
        return { opacity: 0 };
      case 'up':
      default:
        return { opacity: 0, y, x };
    }
  })();

  const target = { opacity: 1, x: 0, y: 0, scale: 1 };

  return (
    <motion.div
      className={className}
      initial={initial}
      whileInView={target}
      viewport={{ once, amount: 0.12 }}
      transition={{ duration, delay, ease: easeOut }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerGrid({ children, className = '', stagger = 0.08, delayChildren = 0.05 }) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
            delayChildren,
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className = '', y = 20 }) {
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.5, ease: easeOut },
        },
      }}
    >
      {children}
    </motion.div>
  );
}
