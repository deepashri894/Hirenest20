'use client';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { validateLead } from '@/lib/validate';
import Toast from './Toast';

const experiences = ['Fresher', 'Less than 1 year', '1-2 years', '3-5 years', '5+ years'];

function Field({ label, name, error, children }) {
  return (
    <div>
      <label htmlFor={name} className="label">{label}</label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18 }}
            className="mt-1 text-xs text-red-600"
            role="alert"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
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
  const [toast, setToast] = useState('');

  const set = (e) => setValues((v) => ({ ...v, [e.target.name]: e.target.value }));
  const err = (n) => errors[n];

  useEffect(() => {
    if (!toast) return undefined;
    const t = window.setTimeout(() => setToast(''), 4200);
    return () => window.clearTimeout(t);
  }, [toast]);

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
      const successMsg = isApp
        ? 'Application submitted! Our team will review your profile and contact you soon.'
        : 'Thank you! Your enquiry has been received. We will get back to you shortly.';
      setStatus({ state: 'success', message: successMsg });
      setToast(isApp ? 'Application submitted successfully!' : 'Enquiry sent successfully!');
      setValues({ country: defaultCountry });
    } catch {
      setStatus({ state: 'error', message: 'Network error. Please check your connection and try again.' });
    }
  }

  const countryOptions = countries.map((c) => <option key={c.slug} value={c.name}>{c.name}</option>);

  return (
    <>
      <Toast message={toast} type="success" onClose={() => setToast('')} />
      <AnimatePresence mode="wait">
        {status.state === 'success' ? (
          <motion.div
            key="form-success"
            initial={{ opacity: 0, scale: 0.95, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-2xl bg-green-50 p-8 text-center ring-1 ring-green-200"
            role="status"
          >
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 360, damping: 20, delay: 0.06 }}
            >
              <CheckCircle2 className="mx-auto text-green-600" size={44} />
            </motion.div>
            <p className="mt-3 font-semibold text-green-800">{status.message}</p>
            <button className="btn-blue mt-5" onClick={() => setStatus({ state: 'idle', message: '' })}>Submit another</button>
          </motion.div>
        ) : (
          <motion.form
            key="form-fields"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onSubmit={onSubmit}
            noValidate
            className="space-y-5"
          >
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
            <AnimatePresence>
              {status.state === 'error' && (
                <motion.p
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="flex items-start gap-2 rounded-xl bg-red-50 p-3 text-sm text-red-700"
                  role="alert"
                >
                  <AlertCircle size={18} className="mt-0.5 shrink-0" />{status.message}
                </motion.p>
              )}
            </AnimatePresence>
            <button type="submit" className="btn-primary w-full sm:w-auto" disabled={status.state === 'loading'}>
              {status.state === 'loading' && <Loader2 size={16} className="animate-spin" />}
              {status.state === 'loading' ? 'Submitting…' : submitLabel || (isApp ? 'Submit Application' : 'Submit Enquiry')}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </>
  );
}
