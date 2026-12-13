import { NextResponse } from 'next/server';
import { adminCookieName, createAdminSession, credentialsMatch, isAdminAuthConfigured } from '@/lib/admin-auth';

export async function POST(request) {
  if (!isAdminAuthConfigured()) {
    return NextResponse.json({ error: 'Admin sign-in is not configured.' }, { status: 503 });
  }
  let credentials;
  try { credentials = await request.json(); } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  }
  if (!credentials || typeof credentials !== 'object' || Array.isArray(credentials)) {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  }
  if (!credentialsMatch(credentials.email, credentials.password)) {
    return NextResponse.json({ error: 'Invalid email or password.' }, { status: 401 });
  }

  const response = NextResponse.json({ ok: true });
  response.cookies.set(adminCookieName, createAdminSession(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/',
    maxAge: 12 * 60 * 60,
  });
  return response;
}
