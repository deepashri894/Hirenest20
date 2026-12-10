'use client';
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import LeadForm from './LeadForm';

export default function CountryEnquiry({ country, countries }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="mt-6">
      <button onClick={() => setOpen(!open)} aria-expanded={open} className="btn-primary">
        Placement Enquiry <ChevronDown size={16} className={`transition ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="card mt-5 p-6">
          <h4 className="mb-4 text-lg font-bold">Apply for placement in {country.name}</h4>
          <LeadForm mode="application" countries={countries} defaultCountry={country.name} source={`placements-${country.slug}`} compact />
        </div>
      )}
    </div>
  );
}
