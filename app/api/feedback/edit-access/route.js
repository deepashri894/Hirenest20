import { NextResponse } from 'next/server';
import { sendFeedbackEditCode, isGoogleSheetsConfigured, verifyFeedbackEditCode } from '@/lib/google-sheets';
import {
  createFeedbackEditSession,
  feedbackEditCookieName,
  feedbackEditSessionMaxAge,
} from '@/lib/feedback-edit-auth';

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

async function readBody(request) {
  try {
    const body = await request.json();
    return body && typeof body === 'object' && !Array.isArray(body) ? body : null;
  } catch {
    return null;
  }
}

function setEditCookie(response, value, maxAge) {
  response.cookies.set(feedbackEditCookieName, value, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/api/feedback/edit',
    maxAge,
  });
  return response;
}

export async function POST(request) {
  const body = await readBody(request);
  if (!body || !['send', 'verify'].includes(body.action) ||
      typeof body.email !== 'string' || !emailRe.test(body.email.trim())) {
    return NextResponse.json({ error: 'Enter a valid email address.' }, { status: 422 });
  }
  if (!isGoogleSheetsConfigured()) {
    return NextResponse.json({ error: 'Feedback editing is unavailable right now.' }, { status: 503 });
  }

  const email = body.email.trim().toLowerCase();
  try {
    if (body.action === 'send') {
      await sendFeedbackEditCode(email);
      return NextResponse.json({
        ok: true,
        message: 'If feedback is saved for this email, a verification code has been sent.',
      });
    }

    if (typeof body.code !== 'string' || !/^\d{6}$/.test(body.code.trim())) {
      return NextResponse.json({ error: 'Enter the six-digit verification code.' }, { status: 422 });
    }
    const result = await verifyFeedbackEditCode(email, body.code.trim());
    if (!result?.verified) {
      return NextResponse.json({ error: 'The verification code is invalid or expired.' }, { status: 401 });
    }

    const response = NextResponse.json({ ok: true });
    return setEditCookie(response, createFeedbackEditSession(email), feedbackEditSessionMaxAge);
  } catch (error) {
    console.error('Unable to verify feedback edit access:', error);
    return NextResponse.json({ error: 'Unable to process the verification request. Please try again.' }, { status: 500 });
  }
}

export async function DELETE() {
  const response = NextResponse.json({ ok: true });
  return setEditCookie(response, '', 0);
}
