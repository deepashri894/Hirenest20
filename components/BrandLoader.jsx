'use client';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';

export function BrandLoader({ label = 'Loading HireNest…', fullScreen = true }) {
  return (
    <div
      className={
        fullScreen
          ? 'flex min-h-[70vh] flex-col items-center justify-center bg-brand-light/40 px-4'
          : 'flex flex-col items-center justify-center py-12 px-4'
      }
      role="status"
      aria-live="polite"
    >
      <div className="relative flex items-center justify-center">
        <motion.span
          className="absolute h-24 w-24 rounded-full border-2 border-brand/20 border-t-brand border-r-accent"
          animate={{ rotate: 360 }}
          transition={{ duration: 1.15, repeat: Infinity, ease: 'linear' }}
          aria-hidden="true"
        />
        <motion.span
          className="absolute h-28 w-28 rounded-full bg-brand/5"
          animate={{ scale: [0.92, 1.08, 0.92], opacity: [0.5, 0.9, 0.5] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          aria-hidden="true"
        />
        <motion.div
          initial={{ scale: 0.9, opacity: 0.6 }}
          animate={{ scale: [0.96, 1.04, 0.96], opacity: 1 }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="relative flex h-20 w-20 items-center justify-center rounded-2xl bg-white p-3 shadow-card"
        >
          <Image src="/logo-icon.png" alt="HireNest" width={64} height={42} priority className="h-10 w-auto object-contain" />
        </motion.div>
      </div>
      <motion.p
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="mt-6 text-sm font-semibold tracking-wide text-brand-dark"
      >
        {label}
      </motion.p>
    </div>
  );
}

const INTRO_DURATION_MS = 10000;

/**
 * Branded intro splash shown once per browser session for 10 seconds,
 * then automatically dismissed to reveal the website.
 */
export function BrandIntroOverlay() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      if (reduced || sessionStorage.getItem('hirenest_intro_seen')) return;
      setVisible(true);
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, []);

  const dismiss = () => {
    try {
      sessionStorage.setItem('hirenest_intro_seen', '1');
    } catch {
      // Ignore storage errors
    }
    setVisible(false);
  };

  useEffect(() => {
    if (!visible) return undefined;
    const timer = window.setTimeout(dismiss, INTRO_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white/95 backdrop-blur-md"
          role="status"
          aria-label="Loading HireNest"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 1.04, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center"
          >
            <div className="relative flex h-24 w-24 items-center justify-center rounded-3xl border border-brand/10 bg-white p-4 shadow-lift">
              <motion.span
                className="absolute -inset-2 rounded-[1.75rem] border-2 border-brand/20 border-t-accent"
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                aria-hidden="true"
              />
              <Image src="/logo-icon.png" alt="HireNest" width={89} height={57} priority className="h-12 w-auto object-contain" />
            </div>
            <p className="mt-4 font-display text-xl font-extrabold tracking-tight text-brand-dark">
              Hire<span className="text-accent">Nest</span>
            </p>
            <p className="mt-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Global careers</p>

            <div className="mt-5 h-1 w-40 overflow-hidden rounded-full bg-slate-200/80" aria-hidden="true">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: INTRO_DURATION_MS / 1000, ease: 'linear' }}
                className="h-full origin-left rounded-full bg-gradient-to-r from-brand to-accent"
              />
            </div>

            <button
              type="button"
              onClick={dismiss}
              className="mt-4 text-xs font-semibold text-slate-400 transition-colors hover:text-brand"
            >
              Skip
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
