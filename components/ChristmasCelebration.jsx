'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, X } from 'lucide-react';
import styles from './ChristmasCelebration.module.css';

const dismissedKey = 'hirenest-christmas-celebration-dismissed';
const snowflakes = Array.from({ length: 32 }, (_, index) => ({
  left: `${(index * 37 + 11) % 100}%`,
  delay: `${-((index * 7) % 20)}s`,
  duration: `${12 + ((index * 11) % 13)}s`,
  size: `${9 + ((index * 5) % 13)}px`,
  drift: `${((index * 17) % 70) - 35}px`,
  opacity: 0.24 + ((index * 13) % 55) / 100,
}));

function ChristmasTree() {
  return (
    <svg className={styles.tree} viewBox="0 0 280 350" aria-hidden="true">
      <defs>
        <linearGradient id="tree-green" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#187a59" />
          <stop offset="1" stopColor="#073d35" />
        </linearGradient>
        <linearGradient id="tree-gold" x1="0" x2="1">
          <stop offset="0" stopColor="#ffe99b" />
          <stop offset="1" stopColor="#d39a2e" />
        </linearGradient>
      </defs>
      <g className={styles.treeSway}>
        <path d="M140 47 103 104h21l-47 61h31l-55 72h174l-55-72h31l-47-61h21z" fill="url(#tree-green)" />
        <path d="M127 294h26v34h-26z" fill="#79502d" />
        <path className={styles.garland} d="M111 111c12 13 40 14 57 0M93 169c21 18 72 19 95 0m-120 69c34 22 107 23 144 0" fill="none" stroke="url(#tree-gold)" strokeLinecap="round" strokeWidth="3" />
        <path className={styles.treeStar} d="m140 11 8 18 20 2-15 13 5 20-18-11-18 11 5-20-15-13 20-2z" fill="#f3c75e" />
        <circle className={`${styles.ornament} ${styles.ornamentRed}`} cx="129" cy="91" r="7" />
        <circle className={`${styles.ornament} ${styles.ornamentGold}`} cx="155" cy="130" r="7" />
        <circle className={`${styles.ornament} ${styles.ornamentBlue}`} cx="105" cy="158" r="7" />
        <circle className={`${styles.ornament} ${styles.ornamentRed}`} cx="177" cy="175" r="8" />
        <circle className={`${styles.ornament} ${styles.ornamentGold}`} cx="132" cy="194" r="7" />
        <circle className={`${styles.ornament} ${styles.ornamentBlue}`} cx="90" cy="222" r="8" />
        <circle className={`${styles.ornament} ${styles.ornamentRed}`} cx="159" cy="235" r="8" />
        <circle className={`${styles.ornament} ${styles.ornamentGold}`} cx="123" cy="257" r="7" />
        <circle className={styles.treeLight} cx="151" cy="83" r="3" />
        <circle className={styles.treeLight} cx="106" cy="129" r="3" />
        <circle className={styles.treeLight} cx="174" cy="148" r="3" />
        <circle className={styles.treeLight} cx="119" cy="185" r="3" />
        <circle className={styles.treeLight} cx="187" cy="211" r="3" />
        <circle className={styles.treeLight} cx="145" cy="222" r="3" />
        <circle className={styles.treeLight} cx="75" cy="231" r="3" />
        <g>
          <rect x="54" y="286" width="48" height="43" rx="4" fill="#b8323b" />
          <path d="M78 286v43m-24-29h48" stroke="#f6d77b" strokeWidth="5" />
          <path d="M78 286c-15-2-17-15-8-16 7-1 8 9 8 16Zm0 0c15-2 17-15 8-16-7-1-8 9-8 16Z" fill="#f6d77b" />
          <rect x="174" y="293" width="52" height="36" rx="4" fill="#193e67" />
          <path d="M200 293v36m-26-23h52" stroke="#fff1ce" strokeWidth="5" />
          <path d="M200 293c-15-2-17-15-8-16 7-1 8 9 8 16Zm0 0c15-2 17-15 8-16-7-1-8 9-8 16Z" fill="#fff1ce" />
        </g>
      </g>
    </svg>
  );
}

function SantaSleigh() {
  return (
    <svg viewBox="0 0 235 92" className={styles.sleighArt} aria-hidden="true">
      <g fill="none" stroke="#f2c76a" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3">
        <path d="M14 37c5-12 17-15 26-9l8 9m-17-6-2-13m2 13 10-10m4 20 7 11m-20-2 1 11m-11-1-4 9m28-3 4 8" />
        <path d="M13 68c11 4 25 4 37-1m-28 9c10 3 21 3 31-1" />
        <path d="m38 42 13-2 7 7-6 7H39" />
      </g>
      <path d="M83 47h75l-11 20H91z" fill="#b8323b" />
      <path d="M78 70c20 13 69 14 91-1m-82 8c22 9 60 8 79-2" fill="none" stroke="#f1c45f" strokeLinecap="round" strokeWidth="4" />
      <path d="M104 31c0-11 9-18 20-18s20 7 20 18v20h-40z" fill="#c83b42" />
      <circle cx="124" cy="27" r="13" fill="#f4cba3" />
      <path d="M108 29c4 5 26 5 32 0-2 15-8 22-16 22s-14-7-16-22Z" fill="#fff" />
      <path d="M105 17c7-13 28-14 38-1l-4 9h-33z" fill="#c83b42" />
      <circle cx="140" cy="13" r="5" fill="#fff" />
      <circle cx="120" cy="27" r="1.8" fill="#17345a" />
      <circle cx="129" cy="27" r="1.8" fill="#17345a" />
      <path d="M121 34c3 2 6 2 9 0" fill="none" stroke="#bd4146" strokeLinecap="round" strokeWidth="2" />
      <path d="M100 48c8 2 15 1 22-3l11 8c-9 10-23 13-36 6z" fill="#f3bd4d" />
      <path d="M98 54c9 4 20 4 29-1" fill="none" stroke="#fff4d7" strokeWidth="3" />
      <path d="M161 47h25" stroke="#f1c45f" strokeLinecap="round" strokeWidth="3" />
      <circle cx="190" cy="47" r="3" fill="#f1c45f" />
    </svg>
  );
}

export default function ChristmasCelebration() {
  const pathname = usePathname();
  const closeButton = useRef(null);
  const dialog = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (pathname?.startsWith('/admin')) {
      setVisible(false);
      return;
    }
    let introPoll;
    try {
      if (window.sessionStorage.getItem(dismissedKey)) return;
      if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ||
          window.sessionStorage.getItem('hirenest_intro_seen')) {
        setVisible(true);
        return;
      }
      introPoll = window.setInterval(() => {
        try {
          if (window.sessionStorage.getItem('hirenest_intro_seen')) {
            window.clearInterval(introPoll);
            if (!window.sessionStorage.getItem(dismissedKey)) setVisible(true);
          }
        } catch {
          window.clearInterval(introPoll);
          setVisible(true);
        }
      }, 200);
    } catch {
      // The seasonal popup still works when browser storage is unavailable.
      setVisible(true);
    }
    return () => window.clearInterval(introPoll);
  }, [pathname]);

  useEffect(() => {
    if (!visible) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButton.current?.focus();
    const onKeyDown = (event) => {
      if (event.key === 'Escape') dismiss();
      if (event.key === 'Tab') {
        const focusable = dialog.current?.querySelectorAll('button:not(:disabled), a[href], input:not(:disabled), textarea:not(:disabled), select:not(:disabled)');
        if (!focusable?.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [visible]);

  function dismiss() {
    try {
      window.sessionStorage.setItem(dismissedKey, '1');
    } catch {
      // Dismissal still applies for the current page if storage is unavailable.
    }
    setVisible(false);
  }

  if (pathname?.startsWith('/admin')) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          ref={dialog}
          className={styles.backdrop}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="christmas-title"
        >
          <div className={styles.snowLayer} aria-hidden="true">
            {snowflakes.map((flake, index) => (
              <span
                key={index}
                className={styles.snowflake}
                style={{
                  left: flake.left,
                  animationDelay: flake.delay,
                  animationDuration: flake.duration,
                  fontSize: flake.size,
                  opacity: flake.opacity,
                  '--snow-drift': flake.drift,
                }}
              >
                {index % 4 === 0 ? '✦' : '❄'}
              </span>
            ))}
          </div>
          <div className={styles.sleigh} aria-hidden="true"><SantaSleigh /></div>

          <motion.section
            className={styles.popup}
            initial={{ opacity: 0, y: 22, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className={styles.topRule} aria-hidden="true" />
            <button ref={closeButton} type="button" className={styles.close} onClick={dismiss} aria-label="Close Christmas greeting">
              <X size={19} />
            </button>
            <div className={styles.copy}>
              <div className={styles.brand}>
                <Image src="/logo-icon.png" alt="" width={50} height={34} className={styles.logo} />
                <span>Hire<span className={styles.brandAccent}>Nest</span><small>PLACEMENTS</small></span>
              </div>
              <h1 id="christmas-title" className={styles.title}>
                Merry <span className={styles.titleAccent}>Christmas!</span>
              </h1>
              <p className={styles.subtitle}>
                Wishing you a joyful Christmas and exciting <span className={styles.subtitleAccent}>career opportunities</span> around the world in the year ahead.
              </p>
              <button type="button" className={styles.continue} onClick={dismiss}>
                Continue exploring <ArrowRight size={17} />
              </button>
            </div>
            <div className={styles.treeScene} aria-hidden="true">
              <div className={styles.treeHalo} />
              <span className={`${styles.sparkle} ${styles.sparkleOne}`}>✦</span>
              <span className={`${styles.sparkle} ${styles.sparkleTwo}`}>✧</span>
              <span className={`${styles.sparkle} ${styles.sparkleThree}`}>✦</span>
              <ChristmasTree />
            </div>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
