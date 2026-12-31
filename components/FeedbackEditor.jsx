'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2, Pencil, Star, X } from 'lucide-react';
import Toast from './Toast';

export default function FeedbackEditor({ feedbackId, initialEmail = '', onFeedbackLoaded }) {
  const router = useRouter();
  const [step, setStep] = useState('closed');
  const [email, setEmail] = useState(initialEmail);
  const [code, setCode] = useState('');
  const [draft, setDraft] = useState({ name: '', message: '', rating: '' });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [toast, setToast] = useState('');

  useEffect(() => {
    if (step === 'closed' && initialEmail) setEmail(initialEmail);
  }, [initialEmail, step]);

  useEffect(() => {
    if (!toast) return undefined;
    const timeout = window.setTimeout(() => setToast(''), 4000);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  async function sendCode(event) {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      const response = await fetch('/api/feedback/edit-access', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'send', email }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        setError(data.error || 'Unable to send a verification code. Please try again.');
        return;
      }
      setStep('code');
      setToast(data.message || 'Check your email for a verification code.');
    } catch {
      setError('Network error. Please check your connection and try again.');
    } finally {
      setBusy(false);
    }
  }

  async function openEditor() {
    setBusy(true);
    setError('');
    setStep('loading');
    try {
      const response = await fetch('/api/feedback/edit', { cache: 'no-store' });
      const data = await response.json().catch(() => ({}));
      if (response.status === 401) {
        setStep('email');
        return;
      }
      if (!response.ok) {
        setError(data.error || 'Unable to load your feedback.');
        setStep('error');
        return;
      }
      if (String(data.data.id) !== String(feedbackId)) {
        setError('This feedback does not belong to the signed-in device.');
        setStep('error');
        return;
      }
      onFeedbackLoaded?.(String(data.data.id));
      setDraft({
        name: data.data.name || '',
        message: data.data.quote || '',
        rating: String(data.data.rating || ''),
      });
      setStep('edit');
    } catch {
      setError('Network error. Please check your connection and try again.');
      setStep('error');
    } finally {
      setBusy(false);
    }
  }

  async function verifyCode(event) {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      const response = await fetch('/api/feedback/edit-access', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'verify', email, code }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        setError(data.error || 'The verification code is invalid or expired.');
        return;
      }

      const feedbackResponse = await fetch('/api/feedback/edit', { cache: 'no-store' });
      const feedbackData = await feedbackResponse.json().catch(() => ({}));
      if (!feedbackResponse.ok) {
        setError(feedbackData.error || 'Unable to load your feedback.');
        return;
      }
      if (String(feedbackData.data.id) !== String(feedbackId)) {
        setError('This feedback does not match the verified email address.');
        setStep('error');
        return;
      }
      onFeedbackLoaded?.(String(feedbackData.data.id));
      setDraft({
        name: feedbackData.data.name || '',
        message: feedbackData.data.quote || '',
        rating: String(feedbackData.data.rating || ''),
      });
      setStep('edit');
      setToast('Email verified. You can now edit your feedback.');
    } catch {
      setError('Network error. Please check your connection and try again.');
    } finally {
      setBusy(false);
    }
  }

  async function saveFeedback(event) {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      const response = await fetch('/api/feedback/edit', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(draft),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        setError(data.errors?.name || data.errors?.rating || data.error || 'Unable to save your feedback.');
        return;
      }
      setStep('closed');
      setToast('Feedback updated successfully!');
      router.refresh();
    } catch {
      setError('Network error. Please check your connection and try again.');
    } finally {
      setBusy(false);
    }
  }

  function closeEditor() {
    setError('');
    setStep('closed');
  }

  return (
    <>
      <Toast message={toast} type="success" onClose={() => setToast('')} />
      {step === 'closed' ? (
        <button
          type="button"
          className="mt-4 inline-flex items-center justify-center rounded-full p-2 text-brand transition-colors hover:bg-brand/10 disabled:opacity-50"
          onClick={openEditor}
          disabled={busy}
          aria-label="Edit this feedback"
          title="Edit this feedback"
        >
          {busy ? <Loader2 size={18} className="animate-spin" /> : <Pencil size={18} />}
        </button>
      ) : (
        <div className="mt-5 rounded-2xl bg-white p-5 ring-1 ring-slate-200 sm:p-7">
          <div className="mb-5 flex items-center justify-between gap-4">
            <h4 className="font-bold text-brand-dark">
              {step === 'loading' ? 'Loading your feedback' : step === 'email' ? 'Verify your email to edit' : step === 'code' ? 'Enter your verification code' : step === 'error' ? 'Unable to load feedback' : 'Edit your feedback'}
            </h4>
            <button type="button" onClick={closeEditor} disabled={busy} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 disabled:opacity-50" aria-label="Close feedback editor">
              <X size={18} />
            </button>
          </div>

          {step === 'loading' && (
            <p className="flex items-center gap-2 text-sm text-slate-600"><Loader2 size={16} className="animate-spin" /> Loading your feedback...</p>
          )}

          {step === 'email' && (
            <form onSubmit={sendCode} className="grid gap-4 sm:grid-cols-[1fr_auto]">
              <div>
                <label htmlFor="edit-feedback-email" className="label">Email Address *</label>
                <input id="edit-feedback-email" type="email" required className="input" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} />
              </div>
              <button type="submit" className="btn-primary self-end" disabled={busy || !email.trim()}>
                {busy && <Loader2 size={16} className="animate-spin" />}
                {busy ? 'Sending...' : 'Send verification code'}
              </button>
            </form>
          )}

          {step === 'code' && (
            <form onSubmit={verifyCode} className="grid gap-4 sm:grid-cols-[1fr_auto]">
              <div>
                <label htmlFor="edit-feedback-code" className="label">Six-digit code *</label>
                <input
                  id="edit-feedback-code"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  maxLength={6}
                  required
                  className="input"
                  value={code}
                  onChange={(event) => setCode(event.target.value.replace(/\D/g, '').slice(0, 6))}
                />
              </div>
              <button type="submit" className="btn-primary self-end" disabled={busy || code.length !== 6}>
                {busy && <Loader2 size={16} className="animate-spin" />}
                {busy ? 'Verifying...' : 'Verify code'}
              </button>
            </form>
          )}

          {step === 'edit' && (
            <form onSubmit={saveFeedback} className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="edit-feedback-name" className="label">Full Name *</label>
                <input id="edit-feedback-name" className="input" required minLength={2} maxLength={200} value={draft.name} onChange={(event) => setDraft((current) => ({ ...current, name: event.target.value }))} />
              </div>
              <fieldset>
                <legend className="label">Your rating *</legend>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((rating) => (
                    <label key={rating} className="cursor-pointer">
                      <input type="radio" name="edit-rating" value={String(rating)} checked={draft.rating === String(rating)} onChange={(event) => setDraft((current) => ({ ...current, rating: event.target.value }))} className="sr-only" aria-label={`${rating} stars`} />
                      <Star size={30} className={Number(draft.rating) >= rating ? 'fill-accent text-accent' : 'text-slate-300'} />
                    </label>
                  ))}
                </div>
              </fieldset>
              <div className="sm:col-span-2">
                <label htmlFor="edit-feedback-message" className="label">Your Feedback</label>
                <textarea id="edit-feedback-message" rows={4} maxLength={2000} className="input" value={draft.message} onChange={(event) => setDraft((current) => ({ ...current, message: event.target.value }))} />
              </div>
              <div className="sm:col-span-2">
                <button type="submit" className="btn-primary" disabled={busy || !draft.name.trim() || !draft.rating}>
                  {busy && <Loader2 size={16} className="animate-spin" />}
                  {busy ? 'Saving...' : 'Save changes'}
                </button>
              </div>
            </form>
          )}

          {step === 'error' && (
            <button type="button" className="btn-primary" onClick={openEditor} disabled={busy}>
              {busy && <Loader2 size={16} className="animate-spin" />}
              Try again
            </button>
          )}

          {error && <p className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-700" role="alert">{error}</p>}
        </div>
      )}
    </>
  );
}
