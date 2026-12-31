'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AlertCircle, Loader2, Star } from 'lucide-react';
import Toast from './Toast';
import FeedbackEditor from './FeedbackEditor';

const submittedEmailStorageKey = 'hirenest-feedback-submitted-emails';

function getSubmittedEmails() {
  try {
    const stored = JSON.parse(window.localStorage.getItem(submittedEmailStorageKey) || '[]');
    return Array.isArray(stored) ? stored.filter((email) => typeof email === 'string') : [];
  } catch {
    return [];
  }
}

function rememberSubmittedEmail(email) {
  try {
    const emails = getSubmittedEmails();
    window.localStorage.setItem(submittedEmailStorageKey, JSON.stringify([...new Set([...emails, email])]));
  } catch {
    // The server still enforces one submission per email if browser storage is unavailable.
  }
}

export default function FeedbackForm({ initialFeedback = [] }) {
  const router = useRouter();
  const [values, setValues] = useState({ email: '', rating: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ state: 'idle', message: '' });
  const [toast, setToast] = useState('');
  const [feedback, setFeedback] = useState(initialFeedback);
  const [ownFeedbackId, setOwnFeedbackId] = useState('');
  const [hasSubmittedFeedback, setHasSubmittedFeedback] = useState(false);
  const [ownershipChecked, setOwnershipChecked] = useState(false);

  useEffect(() => setFeedback(initialFeedback), [initialFeedback]);
  useEffect(() => {
    if (!toast) return undefined;
    const timeout = window.setTimeout(() => setToast(''), 4000);
    return () => window.clearTimeout(timeout);
  }, [toast]);
  useEffect(() => {
    const submittedEmails = getSubmittedEmails();
    if (!submittedEmails.length) return;
    setHasSubmittedFeedback(true);
    setValues((current) => ({ ...current, email: submittedEmails[submittedEmails.length - 1] }));
    setStatus({ state: 'success', message: '' });
  }, []);
  useEffect(() => {
    let cancelled = false;
    async function loadOwnedFeedback() {
      try {
        const response = await fetch('/api/feedback/edit', { cache: 'no-store' });
        const data = await response.json().catch(() => ({}));
        if (!cancelled && response.ok && data.data?.id) {
          setOwnFeedbackId(String(data.data.id));
        }
      } catch (error) {
        console.error('Unable to identify feedback for this device:', error);
      } finally {
        if (!cancelled) setOwnershipChecked(true);
      }
    }
    loadOwnedFeedback();
    return () => { cancelled = true; };
  }, []);

  const set = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    if (name === 'email' && getSubmittedEmails().includes(value.trim().toLowerCase())) {
      setErrors({});
      setStatus({ state: 'success', message: '' });
      setToast('Feedback from this email has already been submitted.');
    }
  };

  async function onSubmit(event) {
    event.preventDefault();
    const found = {};
    if (!values.full_name || values.full_name.trim().length < 2) {
      found.full_name = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test((values.email || '').trim())) {
      found.email = 'Please enter a valid email address.';
    }
    if (!values.rating) found.rating = 'Please select a rating.';
    setErrors(found);
    if (Object.keys(found).length) return;

    setStatus({ state: 'loading', message: '' });
    try {
      const response = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, email: values.email.trim().toLowerCase() }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        setErrors(data.errors || {});
        setStatus({ state: 'error', message: data.error || 'Something went wrong. Please try again.' });
        return;
      }

      const email = values.email.trim().toLowerCase();
      rememberSubmittedEmail(email);
      setHasSubmittedFeedback(true);
      setStatus({ state: 'success', message: '' });
      try {
        const ownerResponse = await fetch('/api/feedback/edit', { cache: 'no-store' });
        const ownerData = await ownerResponse.json().catch(() => ({}));
        if (ownerResponse.ok && ownerData.data?.id) setOwnFeedbackId(String(ownerData.data.id));
      } catch (error) {
        console.error('Unable to identify submitted feedback:', error);
      }
      setToast('Feedback submitted successfully!');
      router.refresh();
    } catch {
      setStatus({ state: 'error', message: 'Network error. Please check your connection and try again.' });
    }
  }

  return (
    <>
      <Toast message={toast} type="success" onClose={() => setToast('')} />
      {feedback.length > 0 && (
        <div className="mb-8" aria-label="Community feedback">
          <h3 className="mb-3 text-lg font-bold">Feedback from our community</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            {feedback.map((item) => (
              <article key={item.id} className="rounded-xl bg-white p-5 ring-1 ring-slate-200">
                <div className="flex gap-1" aria-label={`${item.rating || 0} out of 5 stars`}>
                  {[1, 2, 3, 4, 5].map((rating) => (
                    <Star key={rating} size={16} className={Number(item.rating) >= rating ? 'fill-accent text-accent' : 'text-slate-300'} />
                  ))}
                </div>
                <p className="mt-3 whitespace-pre-wrap text-sm text-slate-700">{item.quote}</p>
                <p className="mt-3 text-sm font-semibold text-brand-dark">{item.name}</p>
                {(String(item.id) === ownFeedbackId || (ownershipChecked && hasSubmittedFeedback && !ownFeedbackId)) && (
                  <FeedbackEditor
                    feedbackId={item.id}
                    initialEmail={values.email}
                    onFeedbackLoaded={(id) => setOwnFeedbackId(id)}
                  />
                )}
              </article>
            ))}
          </div>
        </div>
      )}
      {status.state !== 'success' && (
      <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="feedback-name" className="label">Full Name *</label>
          <input id="feedback-name" name="full_name" className="input" autoComplete="name" value={values.full_name || ''} onChange={set} placeholder="Your full name" />
          {errors.full_name && <p className="mt-1 text-xs text-red-600">{errors.full_name}</p>}
        </div>
        <div>
          <label htmlFor="feedback-email" className="label">Email Address *</label>
          <input id="feedback-email" name="email" type="email" className="input" autoComplete="email" value={values.email} onChange={set} placeholder="you@example.com" />
          {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
        </div>
        <fieldset>
          <legend className="label">How would you rate us? *</legend>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((rating) => (
              <label key={rating} className="cursor-pointer">
                <input
                  type="radio"
                  name="rating"
                  value={String(rating)}
                  checked={values.rating === String(rating)}
                  onChange={set}
                  className="sr-only"
                  aria-label={`${rating} stars`}
                />
                <Star
                  size={32}
                  className={Number(values.rating) >= rating ? 'fill-accent text-accent' : 'text-slate-300'}
                />
              </label>
            ))}
          </div>
          {errors.rating && <p className="mt-1 text-xs text-red-600">{errors.rating}</p>}
        </fieldset>
        <div className="sm:col-span-2">
          <label htmlFor="feedback-message" className="label">Your Feedback</label>
          <textarea id="feedback-message" name="message" rows={4} className="input" value={values.message || ''} onChange={set} placeholder="Tell us about your experience" />
        </div>
        <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" value={values.website || ''} onChange={set} />
        {status.state === 'error' && (
          <p className="flex items-start gap-2 rounded-xl bg-red-50 p-3 text-sm text-red-700 sm:col-span-2" role="alert">
            <AlertCircle size={18} className="mt-0.5 shrink-0" />{status.message}
          </p>
        )}
        <div className="sm:col-span-2">
          <button type="submit" className="btn-primary" disabled={status.state === 'loading'}>
            {status.state === 'loading' && <Loader2 size={16} className="animate-spin" />}
            {status.state === 'loading' ? 'Submitting...' : 'Submit Feedback'}
          </button>
        </div>
      </form>
      )}
    </>
  );
}
