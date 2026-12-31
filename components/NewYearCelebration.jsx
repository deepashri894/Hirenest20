'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowDown, RotateCcw } from 'lucide-react';
import styles from './NewYearCelebration.module.css';

const targetTime = Date.UTC(2026, 11, 31, 18, 30, 0);
const dismissedKey = 'hirenest-new-year-2027-dismissed';
const timeUnits = [
  { key: 'days', label: 'Days' },
  { key: 'hours', label: 'Hours' },
  { key: 'minutes', label: 'Minutes' },
  { key: 'seconds', label: 'Seconds' },
];

function getTimeLeft() {
  const remaining = targetTime - Date.now();
  const totalSeconds = Math.max(0, Math.ceil(remaining / 1000));
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
    isComplete: remaining <= 0,
  };
}

function Fireworks({ replayKey, reducedMotion }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || reducedMotion) return undefined;
    const context = canvas.getContext('2d');
    if (!context) return undefined;

    let frame;
    let lastBurst = 0;
    let burstIndex = 0;
    let particles = [];
    const colors = ['#F7941D', '#F6D68A', '#8BCBE8', '#FFFFFF'];
    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(window.innerWidth * ratio);
      canvas.height = Math.round(window.innerHeight * ratio);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const burst = (time) => {
      const x = window.innerWidth * (0.18 + Math.random() * 0.64);
      const y = window.innerHeight * (0.12 + Math.random() * 0.36);
      const color = colors[burstIndex % colors.length];
      burstIndex += 1;
      const count = 36;
      for (let index = 0; index < count; index += 1) {
        const angle = (Math.PI * 2 * index) / count + Math.random() * 0.08;
        const speed = 0.7 + Math.random() * 2.2;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          decay: 0.009 + Math.random() * 0.008,
          color,
          size: 1 + Math.random() * 1.5,
        });
      }
      lastBurst = time;
    };

    const draw = (time) => {
      context.clearRect(0, 0, window.innerWidth, window.innerHeight);
      if (time - lastBurst > 1050) burst(time);
      particles = particles.filter((particle) => particle.life > 0);
      particles.forEach((particle) => {
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.vy += 0.012;
        particle.life -= particle.decay;
        context.globalAlpha = Math.max(0, particle.life);
        context.fillStyle = particle.color;
        context.shadowBlur = 10;
        context.shadowColor = particle.color;
        context.beginPath();
        context.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        context.fill();
      });
      context.globalAlpha = 1;
      context.shadowBlur = 0;
      frame = window.requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener('resize', resize);
    frame = window.requestAnimationFrame(draw);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
    };
  }, [replayKey, reducedMotion]);

  return <canvas ref={canvasRef} className={styles.fireworks} aria-hidden="true" />;
}

export default function NewYearCelebration() {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const dialog = useRef(null);
  const skipButton = useRef(null);
  const countdownInterval = useRef(null);
  const [visible, setVisible] = useState(false);
  const [phase, setPhase] = useState('countdown');
  const [timeLeft, setTimeLeft] = useState(null);
  const [replayKey, setReplayKey] = useState(0);

  useEffect(() => {
    if (pathname !== '/') {
      setVisible(false);
      return undefined;
    }

    try {
      if (window.sessionStorage.getItem(dismissedKey)) return undefined;
    } catch {
      // Continue with the experience when browser storage is unavailable.
    }

    const updateCountdown = () => {
      const next = getTimeLeft();
      setTimeLeft(next);
      if (next.isComplete) setPhase('celebration');
    };

    updateCountdown();
    setVisible(true);
    countdownInterval.current = window.setInterval(updateCountdown, 1000);
    return () => {
      window.clearInterval(countdownInterval.current);
      countdownInterval.current = null;
    };
  }, [pathname]);

  useEffect(() => {
    if (!visible) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    skipButton.current?.focus();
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

  const dismiss = useCallback(() => {
    try {
      window.sessionStorage.setItem(dismissedKey, '1');
    } catch {
      // Dismissal still applies for the current page when storage is unavailable.
    }
    window.clearInterval(countdownInterval.current);
    countdownInterval.current = null;
    setVisible(false);
  }, []);

  const replay = () => setReplayKey((key) => key + 1);
  if (pathname !== '/') return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          ref={dialog}
          className={styles.overlay}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.65 }}
          role="dialog"
          aria-modal="true"
          aria-label="HIRENEST New Year 2027 celebration"
        >
          <div className={styles.ambient} aria-hidden="true" />
          {phase === 'celebration' && (
            <Fireworks replayKey={replayKey} reducedMotion={prefersReducedMotion} />
          )}
          <button
            ref={skipButton}
            className={styles.skip}
            type="button"
            onClick={dismiss}
          >
            Skip celebration <ArrowDown size={15} aria-hidden="true" />
          </button>

          <div className={styles.content}>
            <AnimatePresence mode="wait" initial={false}>
              {phase === 'countdown' && timeLeft && (
                <motion.section
                  key="countdown"
                  className={styles.countdown}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16, filter: 'blur(8px)' }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.7 }}
                  aria-labelledby="new-year-countdown-title"
                >
                  <p className={styles.eyebrow}>A new chapter is almost here</p>
                  <h1 id="new-year-countdown-title" className={styles.countdownTitle}>
                    Every New Year Begins with <span>New Possibilities.</span>
                  </h1>
                  <div className={styles.timer} aria-label="Time until New Year 2027, India Standard Time">
                    {timeUnits.map(({ key, label }) => (
                      <div className={styles.timeUnit} key={key}>
                        <span className={styles.timeValue} aria-live={key === 'seconds' ? 'off' : undefined}>
                          <motion.span
                            className={styles.number}
                            key={timeLeft[key]}
                            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 5 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
                          >
                            {String(timeLeft[key]).padStart(2, '0')}
                          </motion.span>
                        </span>
                        <span className={styles.timeLabel}>{label}</span>
                      </div>
                    ))}
                  </div>
                  <p className={styles.timezone}>JANUARY 1, 2027 <span /> 12:00 AM IST</p>
                </motion.section>
              )}
              {phase === 'celebration' && (
                <motion.section
                  key={`celebration-${replayKey}`}
                  className={styles.celebration}
                  aria-labelledby="new-year-title"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.9 }}
                >
                  <motion.p
                    className={styles.eyebrow}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: prefersReducedMotion ? 0 : 0.2 }}
                  >
                    A world of possibility begins
                  </motion.p>
                  <motion.h1
                    id="new-year-title"
                    className={styles.headline}
                    initial={{ opacity: 0, scale: prefersReducedMotion ? 1 : 0.92, y: 12 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: prefersReducedMotion ? 0 : 1, delay: prefersReducedMotion ? 0 : 0.35, ease: [0.2, 0.8, 0.2, 1] }}
                  >
                    HAPPY NEW YEAR <span>2027</span>
                  </motion.h1>
                  <motion.div
                    className={styles.brandReveal}
                    initial={{ opacity: 0, y: 14, filter: prefersReducedMotion ? 'none' : 'blur(5px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    transition={{ duration: prefersReducedMotion ? 0 : 0.85, delay: prefersReducedMotion ? 0 : 1.05 }}
                  >
                    <Image
                      src="/logo.png"
                      alt="HIRENEST"
                      width={128}
                      height={106}
                      priority
                      className={styles.logo}
                    />
                    <span className={styles.brandName}>HIRENEST</span>
                    <span className={styles.brandRule} aria-hidden="true" />
                  </motion.div>
                  <motion.div
                    className={styles.message}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: prefersReducedMotion ? 0 : 0.7, delay: prefersReducedMotion ? 0 : 1.55 }}
                  >
                    <p className={styles.tagline}>New Beginnings. Global Opportunities. Greater Success.</p>
                    <p className={styles.wishes}>
                      May the year ahead bring meaningful partnerships, professional growth and limitless opportunities.
                    </p>
                    <p className={styles.signoff}>Warm wishes from HIRENEST</p>
                    <p className={styles.business}>Manpower &amp; Internship Placement</p>
                  </motion.div>
                  <motion.div
                    className={styles.actions}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: prefersReducedMotion ? 0 : 0.6, delay: prefersReducedMotion ? 0 : 2.05 }}
                  >
                    <button className={styles.explore} type="button" onClick={dismiss}>
                      EXPLORE OPPORTUNITIES <ArrowDown size={15} aria-hidden="true" />
                    </button>
                    <button className={styles.replay} type="button" onClick={replay}>
                      <RotateCcw size={14} aria-hidden="true" /> Replay animation
                    </button>
                  </motion.div>
                </motion.section>
              )}
            </AnimatePresence>
          </div>
          <div className={styles.bottomNote} aria-hidden="true">HIRENEST <span>·</span> GLOBAL CAREERS</div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
