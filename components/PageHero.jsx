'use client';
import { motion } from 'motion/react';

const easeOut = [0.22, 1, 0.36, 1];

export default function PageHero({ title, text, eyebrow }) {
  return (
    <section className="relative overflow-hidden border-b border-brand/5 bg-gradient-to-br from-brand-light via-white to-sky-50 py-14 sm:py-16 lg:py-20">
      <motion.div
        animate={{ scale: [1, 1.06, 1], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -right-20 -top-28 h-80 w-80 rounded-full bg-brand/10 blur-3xl"
        aria-hidden
      />
      <motion.div
        animate={{ scale: [1, 1.08, 1], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute -bottom-36 right-1/4 h-72 w-72 rounded-full bg-accent/10 blur-3xl"
        aria-hidden
      />
      <div
        className="absolute inset-0 opacity-[0.045] [background-image:radial-gradient(circle_at_center,#073B5C_1px,transparent_1px)] [background-size:24px_24px]"
        aria-hidden
      />
      <div className="container-x relative">
        {eyebrow && (
          <motion.p
            initial={{ opacity: 0, scale: 0.92, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.4, ease: easeOut }}
            className="mb-4 inline-flex rounded-full border border-brand/10 bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-brand sm:text-sm"
          >
            {eyebrow}
          </motion.p>
        )}
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.06, ease: easeOut }}
          className="max-w-3xl text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl"
        >
          {title}
        </motion.h1>
        {text && (
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.14, ease: easeOut }}
            className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg"
          >
            {text}
          </motion.p>
        )}
      </div>
    </section>
  );
}
