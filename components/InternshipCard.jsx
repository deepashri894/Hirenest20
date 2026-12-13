'use client';
import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowDown, ChevronDown, MapPin, Timer } from 'lucide-react';

export default function InternshipCard({ item, index = 0 }) {
  const [expanded, setExpanded] = useState(false);

  const scrollToEnquiry = () => {
    const el = document.getElementById('enquiry');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.5, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4 }}
      className="card flex h-full flex-col p-7 transition-shadow duration-300 hover:shadow-lift"
    >
      <h3 className="text-xl font-bold">{item.title}</h3>
      <p className="mt-3 text-sm text-slate-600">{item.description}</p>
      <div className="mt-4 flex flex-wrap gap-4 text-sm text-slate-600">
        {item.location && (
          <span className="flex items-center gap-1.5">
            <MapPin size={15} className="text-brand" />
            {item.location}
          </span>
        )}
        {item.duration && (
          <span className="flex items-center gap-1.5">
            <Timer size={15} className="text-brand" />
            {item.duration}
          </span>
        )}
      </div>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="mt-4 space-y-2 rounded-2xl border border-brand/10 bg-brand-light/70 p-4 text-sm text-slate-600">
              {item.field && (
                <p>
                  <strong className="text-brand-dark">Field:</strong> {item.field}
                </p>
              )}
              {item.eligibility && (
                <p>
                  <strong className="text-brand-dark">Eligibility:</strong> {item.eligibility}
                </p>
              )}
              <p className="text-xs text-slate-500">
                Submit an enquiry below and our team will share programme structure and intake dates.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-auto flex flex-wrap items-center gap-3 pt-5">
        <button
          type="button"
          onClick={scrollToEnquiry}
          className="btn-primary !min-h-10 !px-5 !py-2"
        >
          Apply Now <ArrowDown size={15} />
        </button>
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          className="btn-outline-dark !min-h-10 !px-4 !py-2"
        >
          {expanded ? 'Hide details' : 'Programme details'}
          <ChevronDown
            size={15}
            className={`transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`}
          />
        </button>
      </div>
    </motion.div>
  );
}
