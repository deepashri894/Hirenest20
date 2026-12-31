'use client';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'motion/react';
import { ArrowRight, Globe2 } from 'lucide-react';

const easeOut = [0.22, 1, 0.36, 1];

const particles = [
  { top: '14%', left: '8%', size: 8, color: 'bg-brand/20', dx: 12, dy: -16, dur: 9 },
  { top: '24%', left: '42%', size: 6, color: 'bg-accent/25', dx: -10, dy: 14, dur: 11 },
  { top: '68%', left: '14%', size: 10, color: 'bg-accent/20', dx: 14, dy: 10, dur: 12 },
  { top: '76%', left: '48%', size: 7, color: 'bg-brand/15', dx: -12, dy: -12, dur: 10 },
  { top: '16%', right: '12%', size: 9, color: 'bg-brand/20', dx: -14, dy: 14, dur: 11.5 },
  { top: '48%', right: '6%', size: 6, color: 'bg-accent/25', dx: 10, dy: -16, dur: 9.5 },
  { top: '82%', right: '18%', size: 8, color: 'bg-brand/15', dx: 12, dy: -10, dur: 10.5 },
];

export default function HeroSection({ content, countries }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-light via-white to-sky-50">
      <motion.div
        animate={{ scale: [1, 1.08, 1], opacity: [0.75, 1, 0.75] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-brand/10 blur-3xl"
        aria-hidden
      />
      <motion.div
        animate={{ scale: [1, 1.06, 1], opacity: [0.75, 1, 0.75] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-accent/10 blur-3xl"
        aria-hidden
      />
      <div
        className="absolute inset-0 opacity-[0.045] [background-image:radial-gradient(circle_at_center,#073B5C_1px,transparent_1px)] [background-size:26px_26px]"
        aria-hidden
      />

      {/* Slow-moving decorative background dots */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        {particles.map((p, idx) => (
          <motion.span
            key={idx}
            style={{
              top: p.top,
              left: p.left,
              right: p.right,
              width: p.size,
              height: p.size,
            }}
            animate={{
              x: [0, p.dx, 0],
              y: [0, p.dy, 0],
              opacity: [0.4, 0.85, 0.4],
            }}
            transition={{
              duration: p.dur,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: idx * 0.4,
            }}
            className={`absolute rounded-full ${p.color}`}
          />
        ))}
      </div>

      <div className="container-x relative grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16 lg:py-24">
        <div>
          <motion.p
            initial={{ opacity: 0, scale: 0.92, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.45, ease: easeOut }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-brand/10 bg-white/80 px-4 py-2 text-sm font-semibold text-brand shadow-sm"
          >
            <Globe2 size={16} className="text-accent" /> {content.trust_statement}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.58, delay: 0.08, ease: easeOut }}
            className="max-w-3xl text-4xl font-extrabold leading-[1.08] text-brand-dark sm:text-5xl lg:text-6xl"
          >
            {content.hero_title}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.52, delay: 0.18, ease: easeOut }}
            className="mt-5 max-w-xl text-lg leading-relaxed text-slate-600"
          >
            {content.hero_subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.26, ease: easeOut }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <Link href="/placements" className="btn-primary group">
              Explore Opportunities <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
            <Link href="/jobs" className="btn-outline-dark">
              Browse Jobs
            </Link>
          </motion.div>

          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.055, delayChildren: 0.34 },
              },
            }}
            className="mt-10 flex flex-wrap gap-2"
          >
            {countries.map((c) => (
              <motion.div
                key={c.slug}
                variants={{
                  hidden: { opacity: 0, y: 12, scale: 0.94 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    transition: { duration: 0.38, ease: easeOut },
                  },
                }}
                whileHover={{ y: -2, scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <Link
                  href={`/placements#${c.slug}`}
                  className="flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-3 py-1.5 text-xs font-semibold text-slate-600 shadow-sm transition-colors hover:border-brand/30 hover:text-brand"
                >
                  {c.code && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={`https://flagcdn.com/w40/${c.code}.png`}
                      alt=""
                      width="20"
                      height="14"
                      className="h-3.5 w-5 rounded-sm object-cover"
                    />
                  )}
                  {c.name}
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 22 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.16, ease: easeOut }}
          className="flex justify-center"
        >
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
            className="relative w-full max-w-md"
          >
            <motion.div
              animate={{ opacity: [0.65, 1, 0.65], scale: [0.97, 1.04, 0.97] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -inset-5 rounded-[2.5rem] bg-gradient-to-br from-brand/20 via-sky-200/20 to-accent/25 blur-xl"
              aria-hidden
            />
            <div className="relative rounded-[2rem] border border-white bg-white p-6 shadow-lift sm:p-9">
              <div className="mb-4 flex items-center justify-between">
                <span className="rounded-full bg-brand/5 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-brand">
                  Your next chapter
                </span>
                <Globe2 size={19} className="text-accent" />
              </div>
              <Image
                src="/logo.png"
                alt="HireNest – Manpower & Internship Placement Drive"
                width={420}
                height={350}
                priority
                className="mx-auto h-auto w-64 sm:w-80"
              />
              <p className="mt-4 text-center text-sm font-medium text-slate-500">
                Career opportunities across {countries.length} destinations
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
