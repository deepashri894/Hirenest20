import { NextResponse } from 'next/server';
import { appendSheetRecord, isGoogleSheetsConfigured } from '@/lib/google-sheets';

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  }

  if (body.website) return NextResponse.json({ ok: true });

  const errors = {};
  if (!body.full_name || body.full_name.trim().length < 2) {
    errors.full_name = 'Please enter your full name.';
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

  try {
    await appendSheetRecord('enquiries', {
      full_name: body.full_name.trim().slice(0, 200),
      email: '',
      phone: '',
      country: '',
      job_role: `Feedback - ${body.rating} star`,
      qualification: '',
      experience: '',
      message: typeof body.message === 'string' ? body.message.trim().slice(0, 2000) : '',
      source: 'homepage-feedback',
    });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('Unable to save homepage feedback to Google Sheets:', error);
    return NextResponse.json({ error: 'Something went wrong while saving. Please try again.' }, { status: 500 });
  }
}
