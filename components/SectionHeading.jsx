'use client';
import { motion } from 'motion/react';

const easeOut = [0.22, 1, 0.36, 1];

export default function SectionHeading({ eyebrow, title, text, center = true, light = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, ease: easeOut }}
      className={`mb-9 max-w-2xl sm:mb-12 ${center ? 'mx-auto text-center' : ''}`}
    >
      {eyebrow && (
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.22em] text-accent sm:text-sm">
          {eyebrow}
        </p>
      )}
      <h2 className={`text-3xl font-extrabold leading-tight sm:text-4xl ${light ? '!text-white' : ''}`}>
        {title}
      </h2>
      {text && (
        <p className={`mt-4 text-base leading-relaxed sm:text-lg ${light ? 'text-slate-200' : 'text-slate-600'}`}>
          {text}
        </p>
      )}
    </motion.div>
  );
}
