'use client';

import { useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2, Star } from 'lucide-react';
import Toast from './Toast';

export default function FeedbackForm({ initialFeedback = [] }) {
  const [values, setValues] = useState({ rating: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ state: 'idle', message: '' });
  const [toast, setToast] = useState('');
  const [feedback, setFeedback] = useState(initialFeedback);

  const set = (event) => setValues((current) => ({
    ...current,
    [event.target.name]: event.target.value,
  }));

  async function onSubmit(event) {
    event.preventDefault();
    const found = {};
    if (!values.full_name || values.full_name.trim().length < 2) {
      found.full_name = 'Please enter your full name.';
    }
    if (!values.rating) found.rating = 'Please select a rating.';
    setErrors(found);
    if (Object.keys(found).length) return;

    setStatus({ state: 'loading', message: '' });
    try {
      const response = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        setErrors(data.errors || {});
        setStatus({ state: 'error', message: data.error || 'Something went wrong. Please try again.' });
        return;
      }

      setFeedback((current) => [data.data, ...current]);
      setStatus({ state: 'success', message: 'Thank you! Your feedback has been received.' });
      setToast('Feedback submitted successfully!');
      setValues({ rating: '' });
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
              </article>
            ))}
          </div>
        </div>
      )}
      {status.state === 'success' ? (
        <div className="rounded-2xl bg-green-50 p-8 text-center ring-1 ring-green-200" role="status">
          <CheckCircle2 className="mx-auto text-green-600" size={44} />
          <p className="mt-3 font-semibold text-green-800">{status.message}</p>
          <button type="button" className="btn-blue mt-5" onClick={() => setStatus({ state: 'idle', message: '' })}>
            Send more feedback
          </button>
        </div>
      ) : (
      <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="feedback-name" className="label">Full Name *</label>
          <input id="feedback-name" name="full_name" className="input" autoComplete="name" value={values.full_name || ''} onChange={set} placeholder="Your full name" />
          {errors.full_name && <p className="mt-1 text-xs text-red-600">{errors.full_name}</p>}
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
