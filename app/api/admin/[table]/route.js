import { NextResponse } from 'next/server';
import {
  appendSheetRecord,
  deleteSheetRecord,
  listSheetRecords,
  updateSheetRecord,
} from '@/lib/google-sheets';
import { verifyAdminRequest } from '@/lib/admin-auth';

const tables = new Set(['applications', 'enquiries', 'jobs', 'internships', 'countries', 'testimonials', 'site_content']);

function isAllowed(request, table) {
  if (!verifyAdminRequest(request)) return NextResponse.json({ error: 'Please sign in again.' }, { status: 401 });
  if (!tables.has(table)) return NextResponse.json({ error: 'Unknown data sheet.' }, { status: 404 });
  return null;
}

function sheetFailure(error) {
  console.error('Google Sheets admin request failed:', error);
  const detail = error?.message || '';
  const message = /Unauthorized Apps Script request/i.test(detail)
    ? 'GOOGLE_APPS_SCRIPT_TOKEN in .env.local does not match API_TOKEN in Apps Script (Project Settings -> Script Properties).'
    : 'Unable to access Google Sheets. Check the Apps Script deployment URL, token, and sheet headers.';
  return NextResponse.json({ error: message }, { status: 500 });
}

export async function GET(request, { params }) {
  const denied = isAllowed(request, params.table);
  if (denied) return denied;
  try {
    return NextResponse.json({ data: await listSheetRecords(params.table) });
  } catch (error) {
    return sheetFailure(error);
  }
}

export async function POST(request, { params }) {
  const denied = isAllowed(request, params.table);
  if (denied) return denied;
  let record;
  try { record = await request.json(); } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  }
  if (!record || typeof record !== 'object' || Array.isArray(record)) {
    return NextResponse.json({ error: 'Invalid record.' }, { status: 400 });
  }
  try {
    return NextResponse.json({ data: await appendSheetRecord(params.table, record) }, { status: 201 });
  } catch (error) {
    return sheetFailure(error);
  }
}

export async function PUT(request, { params }) {
  const denied = isAllowed(request, params.table);
  if (denied) return denied;
  const id = new URL(request.url).searchParams.get('id');
  if (!id) return NextResponse.json({ error: 'Record ID is required.' }, { status: 400 });
  let record;
  try { record = await request.json(); } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  }
  if (!record || typeof record !== 'object' || Array.isArray(record)) {
    return NextResponse.json({ error: 'Invalid record.' }, { status: 400 });
  }
  try {
    const updated = await updateSheetRecord(params.table, id, record);
    return updated ? NextResponse.json({ ok: true }) : NextResponse.json({ error: 'Record not found.' }, { status: 404 });
  } catch (error) {
    return sheetFailure(error);
  }
}

export async function DELETE(request, { params }) {
  const denied = isAllowed(request, params.table);
  if (denied) return denied;
  const id = new URL(request.url).searchParams.get('id');
  if (!id) return NextResponse.json({ error: 'Record ID is required.' }, { status: 400 });
  try {
    const deleted = await deleteSheetRecord(params.table, id);
    return deleted ? NextResponse.json({ ok: true }) : NextResponse.json({ error: 'Record not found.' }, { status: 404 });
  } catch (error) {
    return sheetFailure(error);
  }
}
