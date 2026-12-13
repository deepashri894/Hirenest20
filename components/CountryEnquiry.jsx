'use client';
import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import LeadForm from './LeadForm';

export default function CountryEnquiry({ country, countries }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="mt-6">
      <button onClick={() => setOpen(!open)} aria-expanded={open} className="btn-primary">
        Placement Enquiry <ChevronDown size={16} className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0, y: -6 }}
            animate={{ opacity: 1, height: 'auto', y: 0 }}
            exit={{ opacity: 0, height: 0, y: -6 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="card mt-5 p-6">
              <h4 className="mb-4 text-lg font-bold">Apply for placement in {country.name}</h4>
              <LeadForm mode="enquiry" countries={countries} defaultCountry={country.name} source={`placements-${country.slug}`} compact />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
