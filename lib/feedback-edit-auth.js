import { createHmac, timingSafeEqual } from 'node:crypto';

export const feedbackEditCookieName = 'hirenest_feedback_edit';
export const feedbackEditDeviceMaxAge = 60 * 60 * 24 * 365;

function signature(payload) {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!secret) throw new Error('Admin session secret is not configured.');
  return createHmac('sha256', secret).update(payload).digest('base64url');
}

export function createFeedbackEditSession(email, maxAge = feedbackEditDeviceMaxAge) {
  const expiresAt = String(Date.now() + maxAge * 1000);
  const encodedEmail = Buffer.from(email).toString('base64url');
  const payload = `${expiresAt}.${encodedEmail}`;
  return `${payload}.${signature(payload)}`;
}

export function getFeedbackEditEmail(request) {
  const token = request.cookies.get(feedbackEditCookieName)?.value || '';
  const [expiresAt, encodedEmail, providedSignature, ...extra] = token.split('.');
  if (extra.length || !/^\d+$/.test(expiresAt || '') || !encodedEmail || !providedSignature) return null;
  if (Number(expiresAt) <= Date.now()) return null;

  const payload = `${expiresAt}.${encodedEmail}`;
  const expected = Buffer.from(signature(payload));
  const actual = Buffer.from(providedSignature);
  if (expected.length !== actual.length || !timingSafeEqual(expected, actual)) return null;

  const email = Buffer.from(encodedEmail, 'base64url').toString('utf8');
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) ? email : null;
}
