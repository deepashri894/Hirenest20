'use client';
import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Search } from 'lucide-react';
import JobCard from './JobCard';

const uniq = (arr) => [...new Set(arr.filter(Boolean))].sort();
const easeOut = [0.22, 1, 0.36, 1];

export default function JobsExplorer({ jobs, countries }) {
  const [f, setF] = useState({ q: '', country: '', industry: '', experience: '', type: '' });
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }));
  const nameOf = (slug) => countries.find((c) => c.slug === slug)?.name || slug;

  const industries = useMemo(() => uniq(jobs.map((j) => j.industry)), [jobs]);
  const experiences = useMemo(() => uniq(jobs.map((j) => j.experience)), [jobs]);
  const types = useMemo(() => uniq(jobs.map((j) => j.job_type)), [jobs]);

  const results = jobs.filter((j) => {
    const q = f.q.trim().toLowerCase();
    return (
      (!q || `${j.title} ${j.industry} ${nameOf(j.country_slug)}`.toLowerCase().includes(q)) &&
      (!f.country || j.country_slug === f.country) &&
      (!f.industry || j.industry === f.industry) &&
      (!f.experience || j.experience === f.experience) &&
      (!f.type || j.job_type === f.type)
    );
  });

  const Select = ({ k, label, options }) => (
    <select aria-label={label} className="input" value={f[k]} onChange={set(k)}>
      <option value="">{label}</option>
      {options.map((o) => (
        <option key={o.value ?? o} value={o.value ?? o}>
          {o.label ?? o}
        </option>
      ))}
    </select>
  );

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: easeOut }}
        className="card grid gap-3 p-5 sm:grid-cols-2 lg:grid-cols-5"
      >
        <div className="relative sm:col-span-2 lg:col-span-5">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            aria-label="Search jobs"
            className="input !pl-11"
            placeholder="Search by job title, industry or country"
            value={f.q}
            onChange={set('q')}
          />
        </div>
        <Select k="country" label="All countries" options={countries.map((c) => ({ value: c.slug, label: c.name }))} />
        <Select k="industry" label="All industries" options={industries} />
        <Select k="experience" label="Any experience" options={experiences} />
        <Select k="type" label="Any job type" options={types} />
        <button
          className="btn-outline-dark !py-3"
          onClick={() => setF({ q: '', country: '', industry: '', experience: '', type: '' })}
        >
          Reset filters
        </button>
      </motion.div>

      <motion.p
        key={results.length}
        initial={{ opacity: 0.5, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className="mt-6 text-sm text-slate-500"
        aria-live="polite"
      >
        {results.length} {results.length === 1 ? 'opportunity' : 'opportunities'} found
      </motion.p>

      <AnimatePresence mode="wait">
        {results.length ? (
          <motion.div
            key="jobs-grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {results.map((j, idx) => (
                <motion.div
                  key={j.id}
                  layout
                  initial={{ opacity: 0, y: 18, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95, y: -8 }}
                  transition={{
                    duration: 0.3,
                    delay: Math.min(idx * 0.04, 0.24),
                    ease: easeOut,
                  }}
                >
                  <JobCard job={j} countryName={nameOf(j.country_slug)} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <motion.div
            key="jobs-empty"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: easeOut }}
            className="card mt-6 p-10 text-center text-slate-500"
          >
            No opportunities match your filters. Try resetting them or contact us for upcoming openings.
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
