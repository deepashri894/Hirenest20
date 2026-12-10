import { NextResponse } from 'next/server';
import { getSupabase } from './supabase/client';
import { validateLead } from './validate';

const clip = (s, n = 2000) => (typeof s === 'string' ? s.trim().slice(0, n) : null) || null;

// Common handler: validate, honeypot check, insert into `table` (RLS allows insert-only for visitors).
export async function handleSubmit(request, table, pick) {
  let body;
  try { body = await request.json(); } catch { return NextResponse.json({ error: 'Invalid request.' }, { status: 400 }); }
  if (body.website) return NextResponse.json({ ok: true }); // honeypot: bots fill this hidden field

  const errors = validateLead(body);
  if (Object.keys(errors).length) return NextResponse.json({ error: 'Please correct the highlighted fields.', errors }, { status: 422 });

  const sb = getSupabase();
  if (!sb) return NextResponse.json({ error: 'Submissions are not enabled yet. Please contact us directly via phone or WhatsApp.' }, { status: 503 });

  const row = Object.fromEntries(Object.entries(pick(body)).map(([k, v]) => [k, clip(v)]));
  const { error } = await sb.from(table).insert(row);
  if (error) return NextResponse.json({ error: 'Something went wrong while saving. Please try again.' }, { status: 500 });
  return NextResponse.json({ ok: true });
}
