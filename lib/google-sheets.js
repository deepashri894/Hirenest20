import { randomUUID } from 'node:crypto';
import * as seed from './seed';

const tables = new Set([
  'applications',
  'enquiries',
  'jobs',
  'internships',
  'countries',
  'testimonials',
  'site_content',
]);

export function isGoogleSheetsConfigured() {
  return Boolean(process.env.GOOGLE_APPS_SCRIPT_URL && process.env.GOOGLE_APPS_SCRIPT_TOKEN);
}

function seedRecords(table) {
  if (table === 'site_content') {
    return Object.entries(seed.content).map(([key, value]) => ({ key, value }));
  }
  return seed[table] || [];
}

async function appsScriptRequest(action, table, extra = {}) {
  if (!tables.has(table)) throw new Error('Unknown data sheet.');
  const url = process.env.GOOGLE_APPS_SCRIPT_URL;
  const token = process.env.GOOGLE_APPS_SCRIPT_TOKEN;
  if (!url || !token) {
    throw new Error('Google Apps Script is not configured. Set GOOGLE_APPS_SCRIPT_URL and GOOGLE_APPS_SCRIPT_TOKEN.');
  }

  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    cache: 'no-store',
    redirect: 'follow',
    body: JSON.stringify({
      token,
      action,
      table,
      seedRecords: seedRecords(table),
      ...extra,
    }),
  });
  const result = await response.json().catch(() => null);
  if (!response.ok || !result?.ok) {
    throw new Error(result?.error || `Google Apps Script request failed (${response.status}). Verify its deployment URL and access settings.`);
  }
  return result.data;
}

export async function listSheetRecords(table) {
  return appsScriptRequest('list', table);
}

export async function appendSheetRecord(table, values) {
  const timestamp = new Date().toISOString();
  let normalizedValues = values;
  if (table === 'countries') {
    const name = String(values.name || '').trim();
    const slug = String(values.slug || name)
      .trim()
      .toLowerCase()
      .normalize('NFKD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    normalizedValues = {
      code: '',
      sort: 999,
      description: '',
      details: '',
      image_url: '',
      ...values,
      slug,
    };
  }
  const record = {
    ...normalizedValues,
    ...(table !== 'site_content' && table !== 'countries' ? { id: values.id || randomUUID() } : {}),
    ...(['applications', 'enquiries'].includes(table) ? { status: values.status || (table === 'enquiries' ? 'New' : 'new') } : {}),
    ...(['jobs', 'internships', 'testimonials'].includes(table) ? {
      created_at: values.created_at || timestamp,
      updated_at: timestamp,
    } : {}),
  };
  return appsScriptRequest('append', table, { record });
}

export async function updateSheetRecord(table, id, record) {
  return appsScriptRequest('update', table, { id, record });
}

export async function deleteSheetRecord(table, id) {
  return appsScriptRequest('delete', table, { id });
}

export async function sendFeedbackEditCode(email) {
  return appsScriptRequest('sendFeedbackEditCode', 'testimonials', { email });
}

export async function verifyFeedbackEditCode(email, code) {
  return appsScriptRequest('verifyFeedbackEditCode', 'testimonials', { email, code });
}

export async function uploadTestimonialImage(fileName, mimeType, data) {
  return appsScriptRequest('uploadImage', 'testimonials', { fileName, mimeType, data });
}
