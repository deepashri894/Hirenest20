'use client';
import { useState } from 'react';
import { CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { validateLead } from '@/lib/validate';

const experiences = ['Fresher', 'Less than 1 year', '1-2 years', '3-5 years', '5+ years'];

function Field({ label, name, error, children }) {
  return (
    <div>
      <label htmlFor={name} className="label">{label}</label>
      {children}
      {error && <p className="mt-1 text-xs text-red-600" role="alert">{error}</p>}
    </div>
  );
}

/**
 * mode: 'enquiry' -> POST /api/enquiry (contact page, internships)
 *       'application' -> POST /api/application (jobs, placements)
 */
export default function LeadForm({ mode = 'enquiry', countries = [], jobId, jobTitle, defaultCountry = '', source, submitLabel, compact }) {
  const isApp = mode === 'application';
  const [values, setValues] = useState({ country: defaultCountry });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ state: 'idle', message: '' });

  const set = (e) => setValues((v) => ({ ...v, [e.target.name]: e.target.value }));
  const err = (n) => errors[n];

  async function onSubmit(e) {
    e.preventDefault();
    const found = validateLead(values);
    setErrors(found);
    if (Object.keys(found).length) return;
    setStatus({ state: 'loading', message: '' });
    try {
      const payload = { ...values, source, ...(isApp ? { job_id: jobId, job_title: jobTitle } : {}) };
      const res = await fetch(isApp ? '/api/application' : '/api/enquiry', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (data.errors) setErrors(data.errors);
        setStatus({ state: 'error', message: data.error || 'Something went wrong. Please try again.' });
        return;
      }
      setStatus({ state: 'success', message: isApp ? 'Application submitted! Our team will review your profile and contact you soon.' : 'Thank you! Your enquiry has been received. We will get back to you shortly.' });
      setValues({ country: defaultCountry });
    } catch {
      setStatus({ state: 'error', message: 'Network error. Please check your connection and try again.' });
    }
  }

  if (status.state === 'success') {
    return (
      <div className="rounded-2xl bg-green-50 p-8 text-center ring-1 ring-green-200" role="status">
        <CheckCircle2 className="mx-auto text-green-600" size={44} />
        <p className="mt-3 font-semibold text-green-800">{status.message}</p>
        <button className="btn-blue mt-5" onClick={() => setStatus({ state: 'idle', message: '' })}>Submit another</button>
      </div>
    );
  }

  const countryOptions = countries.map((c) => <option key={c.slug} value={c.name}>{c.name}</option>);

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full Name *" name="full_name" error={err('full_name')}>
          <input id="full_name" name="full_name" className="input" autoComplete="name" value={values.full_name || ''} onChange={set} placeholder="Your full name" />
        </Field>
        <Field label="Email Address *" name="email" error={err('email')}>
          <input id="email" name="email" type="email" className="input" autoComplete="email" value={values.email || ''} onChange={set} placeholder="you@example.com" />
        </Field>
        <Field label="Mobile Number *" name="phone" error={err('phone')}>
          <input id="phone" name="phone" type="tel" className="input" autoComplete="tel" value={values.phone || ''} onChange={set} placeholder="+91 98765 43210" />
        </Field>
        <Field label="Interested Country" name="country">
          <select id="country" name="country" className="input" value={values.country || ''} onChange={set}>
            <option value="">Select country</option>{countryOptions}
          </select>
        </Field>
        {!isApp && (
          <Field label="Interested Job Role" name="job_role">
            <input id="job_role" name="job_role" className="input" value={values.job_role || ''} onChange={set} placeholder="e.g. Hotel Operations" />
          </Field>
        )}
        <Field label="Qualification" name="qualification">
          <input id="qualification" name="qualification" className="input" value={values.qualification || ''} onChange={set} placeholder="e.g. BHM, B.Com, Diploma" />
        </Field>
        <Field label="Experience" name="experience">
          <select id="experience" name="experience" className="input" value={values.experience || ''} onChange={set}>
            <option value="">Select experience</option>{experiences.map((x) => <option key={x}>{x}</option>)}
          </select>
        </Field>
        {isApp && (
          <Field label="Resume Link (optional)" name="resume_url" error={err('resume_url')}>
            <input id="resume_url" name="resume_url" className="input" value={values.resume_url || ''} onChange={set} placeholder="Google Drive / Dropbox link" />
          </Field>
        )}
      </div>
      <Field label="Message" name="message">
        <textarea id="message" name="message" rows={compact ? 3 : 4} className="input" value={values.message || ''} onChange={set} placeholder="Tell us about your career goals" />
      </Field>
      {/* honeypot */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" value={values.website || ''} onChange={set} />
      {status.state === 'error' && (
        <p className="flex items-start gap-2 rounded-xl bg-red-50 p-3 text-sm text-red-700" role="alert"><AlertCircle size={18} className="mt-0.5 shrink-0" />{status.message}</p>
      )}
      <button type="submit" className="btn-primary w-full sm:w-auto" disabled={status.state === 'loading'}>
        {status.state === 'loading' && <Loader2 size={16} className="animate-spin" />}
        {submitLabel || (isApp ? 'Submit Application' : 'Submit Enquiry')}
      </button>
    </form>
  );
}
