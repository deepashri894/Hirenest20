import { createHmac, timingSafeEqual } from 'node:crypto';

export const adminCookieName = 'hirenest_admin';

export function isAdminAuthConfigured() {
  return Boolean(process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD && process.env.ADMIN_SESSION_SECRET);
}

function signature(expiresAt) {
  return createHmac('sha256', process.env.ADMIN_SESSION_SECRET).update(expiresAt).digest('base64url');
}

export function verifyAdminRequest(request) {
  if (!isAdminAuthConfigured()) return false;
  const token = request.cookies.get(adminCookieName)?.value || '';
  const [expiresAt, providedSignature] = token.split('.');
  if (!/^\d+$/.test(expiresAt || '') || !providedSignature || Number(expiresAt) <= Date.now()) return false;
  const expected = Buffer.from(signature(expiresAt));
  const actual = Buffer.from(providedSignature);
  return expected.length === actual.length && timingSafeEqual(expected, actual);
}

export function createAdminSession() {
  const expiresAt = String(Date.now() + 12 * 60 * 60 * 1000);
  return `${expiresAt}.${signature(expiresAt)}`;
}

export function credentialsMatch(email, password) {
  if (!isAdminAuthConfigured()) return false;
  if (typeof email !== 'string' || typeof password !== 'string') return false;
  const expectedEmail = Buffer.from(process.env.ADMIN_EMAIL);
  const providedEmail = Buffer.from(email);
  const expectedPassword = Buffer.from(process.env.ADMIN_PASSWORD);
  const providedPassword = Buffer.from(password);
  return expectedEmail.length === providedEmail.length
    && expectedPassword.length === providedPassword.length
    && timingSafeEqual(expectedEmail, providedEmail)
    && timingSafeEqual(expectedPassword, providedPassword);
}
