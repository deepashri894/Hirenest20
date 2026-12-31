import { NextResponse } from 'next/server';
import { appendSheetRecord, isGoogleSheetsConfigured } from '@/lib/google-sheets';
import {
  createFeedbackEditSession,
  feedbackEditCookieName,
  feedbackEditDeviceMaxAge,
} from '@/lib/feedback-edit-auth';

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  }

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  }

  if (body.website) return NextResponse.json({ ok: true });

  const errors = {};
  if (typeof body.full_name !== 'string' || body.full_name.trim().length < 2) {
    errors.full_name = 'Please enter your full name.';
  }
  if (typeof body.email !== 'string' || !emailRe.test(body.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!body.rating || !['1', '2', '3', '4', '5'].includes(String(body.rating))) {
    errors.rating = 'Please select a rating.';
  }
  if (Object.keys(errors).length) {
    return NextResponse.json({ error: 'Please correct the highlighted fields.', errors }, { status: 422 });
  }

  if (!isGoogleSheetsConfigured()) {
    return NextResponse.json({ error: 'Submissions are not enabled yet. Please contact us directly via phone or WhatsApp.' }, { status: 503 });
  }
  if (!process.env.ADMIN_SESSION_SECRET) {
    return NextResponse.json({ error: 'Feedback submissions are unavailable right now. Please contact us directly.' }, { status: 503 });
  }

  try {
    const message = typeof body.message === 'string' ? body.message.trim().slice(0, 2000) : '';
    const email = body.email.trim().toLowerCase();
    const editSession = createFeedbackEditSession(email);
    await appendSheetRecord('testimonials', {
      name: body.full_name.trim().slice(0, 200),
      email,
      country: '',
      quote: message || `Rated HireNest ${body.rating} out of 5 stars.`,
      photo_url: '',
      is_sample: false,
      is_active: true,
      rating: Number(body.rating),
    });
    const response = NextResponse.json({ ok: true });
    response.cookies.set(feedbackEditCookieName, editSession, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      path: '/api/feedback/edit',
      maxAge: feedbackEditDeviceMaxAge,
    });
    return response;
  } catch (error) {
    console.error('Unable to save homepage feedback to Google Sheets:', error);
    return NextResponse.json({ error: 'Something went wrong while saving. Please try again.' }, { status: 500 });
  }
}
