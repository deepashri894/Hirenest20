import { NextResponse } from 'next/server';
import { getVerifiedFeedbackEmail, feedbackEditCookieName } from '@/lib/feedback-edit-auth';
import { isGoogleSheetsConfigured, listSheetRecords, updateSheetRecord } from '@/lib/google-sheets';

function expireEditCookie(response) {
  response.cookies.set(feedbackEditCookieName, '', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/api/feedback/edit',
    maxAge: 0,
  });
  return response;
}

async function findOwnedFeedback(email) {
  const records = await listSheetRecords('testimonials');
  return records.find((record) => String(record.email || '').trim().toLowerCase() === email) || null;
}

export async function GET(request) {
  const email = getVerifiedFeedbackEmail(request);
  if (!email) return NextResponse.json({ error: 'Verify your email to edit feedback.' }, { status: 401 });
  if (!isGoogleSheetsConfigured()) {
    return NextResponse.json({ error: 'Feedback editing is unavailable right now.' }, { status: 503 });
  }

  try {
    const record = await findOwnedFeedback(email);
    if (!record) return NextResponse.json({ error: 'No feedback was found for this email.' }, { status: 404 });
    return NextResponse.json({
      data: {
        name: record.name || '',
        quote: record.quote || '',
        rating: String(record.rating || ''),
      },
    }, { headers: { 'Cache-Control': 'no-store' } });
  } catch (error) {
    console.error('Unable to load feedback for editing:', error);
    return NextResponse.json({ error: 'Unable to load your feedback. Please try again.' }, { status: 500 });
  }
}

export async function PUT(request) {
  const email = getVerifiedFeedbackEmail(request);
  if (!email) return NextResponse.json({ error: 'Verify your email to edit feedback.' }, { status: 401 });
  if (!isGoogleSheetsConfigured()) {
    return NextResponse.json({ error: 'Feedback editing is unavailable right now.' }, { status: 503 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  }
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  }
  if (typeof body.name !== 'string' || body.name.trim().length < 2) {
    return NextResponse.json({ errors: { name: 'Please enter your name.' } }, { status: 422 });
  }
  if (!['1', '2', '3', '4', '5'].includes(String(body.rating))) {
    return NextResponse.json({ errors: { rating: 'Please select a rating.' } }, { status: 422 });
  }

  try {
    const record = await findOwnedFeedback(email);
    if (!record) return NextResponse.json({ error: 'No feedback was found for this email.' }, { status: 404 });
    const message = typeof body.message === 'string' ? body.message.trim().slice(0, 2000) : '';
    const updated = await updateSheetRecord('testimonials', record.id, {
      name: body.name.trim().slice(0, 200),
      quote: message || `Rated HireNest ${body.rating} out of 5 stars.`,
      rating: Number(body.rating),
    });
    if (!updated) return NextResponse.json({ error: 'Your feedback could not be found.' }, { status: 404 });

    return expireEditCookie(NextResponse.json({ ok: true }));
  } catch (error) {
    console.error('Unable to update feedback:', error);
    return NextResponse.json({ error: 'Unable to save your feedback. Please try again.' }, { status: 500 });
  }
}
