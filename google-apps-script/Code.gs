const SHEETS = {
  applications: ['id', 'created_at', 'status', 'job_id', 'job_title', 'country', 'full_name', 'email', 'phone', 'qualification', 'experience', 'resume_url', 'message', 'source', 'internal_notes'],
  enquiries: ['id', 'created_at', 'status', 'full_name', 'email', 'phone', 'country', 'job_role', 'qualification', 'experience', 'message', 'source', 'internal_notes'],
  jobs: ['id', 'created_at', 'updated_at', 'title', 'country_slug', 'industry', 'experience', 'job_type', 'description', 'requirements', 'is_active', 'is_sample'],
  internships: ['id', 'created_at', 'updated_at', 'title', 'field', 'duration', 'location', 'description', 'eligibility', 'is_active'],
  countries: ['slug', 'name', 'code', 'sort', 'tagline', 'description', 'details', 'categories', 'image_url'],
  testimonials: ['id', 'created_at', 'updated_at', 'name', 'country', 'quote', 'photo_url', 'is_sample', 'is_active', 'rating', 'email'],
  site_content: ['key', 'value'],
};

const ARRAY_FIELDS = new Set(['categories']);
const BOOLEAN_FIELDS = new Set(['is_active', 'is_sample']);
const FEEDBACK_EDIT_CODE_TTL_SECONDS = 600;
const FEEDBACK_EDIT_CODE_MAX_ATTEMPTS = 5;

function jsonResponse(value) {
  return ContentService.createTextOutput(JSON.stringify(value))
    .setMimeType(ContentService.MimeType.JSON);
}

function setupHireNest() {
  const spreadsheet = SpreadsheetApp.openById('1J5gZevKraUCRro2qQuIXKfbfgqLGrXBhtmL221mKF3I');
  const properties = PropertiesService.getScriptProperties();
  properties.setProperty('SPREADSHEET_ID', spreadsheet.getId());

  let token = properties.getProperty('API_TOKEN');
  if (!token) {
    token = Utilities.getUuid().replace(/-/g, '') + Utilities.getUuid().replace(/-/g, '');
    properties.setProperty('API_TOKEN', token);
  }
  Logger.log('Setup complete. Copy this token into GOOGLE_APPS_SCRIPT_TOKEN in your server .env.local: ' + token);
}

function authorizeFeedbackEmail() {
  Logger.log('Remaining daily email quota: ' + GmailApp.getRemainingDailyQuota());
}

function doPost(event) {
  try {
    const request = JSON.parse(event.postData.contents);
    const properties = PropertiesService.getScriptProperties();
    const expectedToken = properties.getProperty('API_TOKEN');
    if (!expectedToken || request.token !== expectedToken) {
      return jsonResponse({ ok: false, error: 'Unauthorized Apps Script request.' });
    }

    if (request.action === 'uploadImage') {
      if (request.table !== 'testimonials' ||
          ['image/jpeg', 'image/png', 'image/webp'].indexOf(request.mimeType) === -1 ||
          typeof request.fileName !== 'string' ||
          typeof request.data !== 'string') {
        throw new Error('Invalid image upload.');
      }
      const imageBytes = Utilities.base64Decode(request.data);
      if (imageBytes.length > 3 * 1024 * 1024) throw new Error('Image must be 3 MB or smaller.');
      const image = DriveApp.createFile(Utilities.newBlob(imageBytes, request.mimeType, request.fileName));
      image.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
      return jsonResponse({
        ok: true,
        data: { url: 'https://drive.google.com/thumbnail?id=' + image.getId() + '&sz=w800' },
      });
    }

    const spreadsheetId = properties.getProperty('SPREADSHEET_ID');
    if (!spreadsheetId) throw new Error('Run setupHireNest once from the Apps Script editor first.');
    const spreadsheet = SpreadsheetApp.openById(spreadsheetId);
    const sheet = getOrCreateSheet(spreadsheet, request.table, request.seedRecords || []);

    if (request.action === 'sendFeedbackEditCode') {
      return jsonResponse({ ok: true, data: { sent: sendFeedbackEditCode(sheet, request.email) } });
    }
    if (request.action === 'verifyFeedbackEditCode') {
      return jsonResponse({ ok: true, data: { verified: verifyFeedbackEditCode(request.email, request.code) } });
    }
    if (request.action === 'list') {
      return jsonResponse({ ok: true, data: readRecords(sheet, request.table) });
    }
    if (request.action === 'append') {
      const record = normalizeRecord(request.table, request.record || {});
      if (request.table === 'testimonials' && record.email) {
        const lock = LockService.getScriptLock();
        lock.waitLock(10000);
        try {
          const email = String(record.email).trim().toLowerCase();
          const duplicate = readRecords(sheet, request.table).some(function (existing) {
            return String(existing.email || '').trim().toLowerCase() === email;
          });
          if (duplicate) return jsonResponse({ ok: true, data: { duplicate: true } });
          sheet.appendRow(rowValues(request.table, record));
          return jsonResponse({ ok: true, data: { duplicate: false, record: record } });
        } finally {
          lock.releaseLock();
        }
      }
      sheet.appendRow(rowValues(request.table, record));
      return jsonResponse({ ok: true, data: record });
    }
    if (request.action === 'update') {
      const result = updateRecord(sheet, request.table, request.id, request.record || {});
      return jsonResponse({ ok: true, data: result });
    }
    if (request.action === 'delete') {
      const deleted = deleteRecord(sheet, request.table, request.id);
      return jsonResponse({ ok: true, data: deleted });
    }
    throw new Error('Unknown Apps Script action.');
  } catch (error) {
    return jsonResponse({ ok: false, error: error.message || 'Apps Script request failed.' });
  }
}

function feedbackEmailDigest(email) {
  const bytes = Utilities.computeDigest(
    Utilities.DigestAlgorithm.SHA_256,
    email,
    Utilities.Charset.UTF_8
  );
  return Utilities.base64EncodeWebSafe(bytes).replace(/=+$/g, '');
}

function feedbackEditCodeDigest(email, code) {
  const bytes = Utilities.computeDigest(
    Utilities.DigestAlgorithm.SHA_256,
    email + ':' + code,
    Utilities.Charset.UTF_8
  );
  return Utilities.base64EncodeWebSafe(bytes).replace(/=+$/g, '');
}

function sendFeedbackEditCode(sheet, email) {
  const normalizedEmail = String(email || '').trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(normalizedEmail)) return false;
  const ownsFeedback = readRecords(sheet, 'testimonials').some(function (record) {
    return String(record.email || '').trim().toLowerCase() === normalizedEmail;
  });
  if (!ownsFeedback) return false;

  const emailKey = feedbackEmailDigest(normalizedEmail);
  const cache = CacheService.getScriptCache();
  const codeKey = 'feedback_edit_code_' + emailKey;
  const cooldownKey = 'feedback_edit_cooldown_' + emailKey;
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  let code;
  try {
    if (cache.get(cooldownKey)) return false;

    const properties = PropertiesService.getScriptProperties();
    const today = Utilities.formatDate(new Date(), 'GMT', 'yyyyMMdd');
    let daily = {};
    try {
      daily = JSON.parse(properties.getProperty('FEEDBACK_EDIT_EMAIL_DAILY') || '{}');
    } catch (error) {
      daily = {};
    }
    const count = daily.day === today ? Number(daily.count) || 0 : 0;
    if (count >= 50) return false;

    code = String(100000 + (parseInt(Utilities.getUuid().replace(/-/g, '').slice(0, 8), 16) % 900000));
    const expiresAt = Date.now() + FEEDBACK_EDIT_CODE_TTL_SECONDS * 1000;
    cache.put(codeKey, JSON.stringify({
      digest: feedbackEditCodeDigest(normalizedEmail, code),
      attempts: 0,
      expiresAt: expiresAt,
    }), FEEDBACK_EDIT_CODE_TTL_SECONDS);
    cache.put(cooldownKey, '1', 60);
    properties.setProperty('FEEDBACK_EDIT_EMAIL_DAILY', JSON.stringify({ day: today, count: count + 1 }));
  } finally {
    lock.releaseLock();
  }

  GmailApp.sendEmail(
    normalizedEmail,
    'Your HireNest feedback edit code',
    'Your verification code is ' + code + '. It expires in 10 minutes. If you did not request this code, you can ignore this email.',
    { name: 'HireNest' }
  );
  return true;
}

function verifyFeedbackEditCode(email, code) {
  const normalizedEmail = String(email || '').trim().toLowerCase();
  const normalizedCode = String(code || '').trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(normalizedEmail) || !/^\d{6}$/.test(normalizedCode)) {
    return false;
  }

  const cache = CacheService.getScriptCache();
  const codeKey = 'feedback_edit_code_' + feedbackEmailDigest(normalizedEmail);
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const stored = cache.get(codeKey);
    if (!stored) return false;

    const challenge = JSON.parse(stored);
    if (Date.now() >= challenge.expiresAt) {
      cache.remove(codeKey);
      return false;
    }
    if (feedbackEditCodeDigest(normalizedEmail, normalizedCode) !== challenge.digest) {
      challenge.attempts += 1;
      if (challenge.attempts >= FEEDBACK_EDIT_CODE_MAX_ATTEMPTS) {
        cache.remove(codeKey);
      } else {
        cache.put(
          codeKey,
          JSON.stringify(challenge),
          Math.max(1, Math.ceil((challenge.expiresAt - Date.now()) / 1000))
        );
      }
      return false;
    }

    cache.remove(codeKey);
    return true;
  } finally {
    lock.releaseLock();
  }
}

function getHeaders(table) {
  const headers = SHEETS[table];
  if (!headers) throw new Error('Unknown data sheet.');
  return headers;
}

function getOrCreateSheet(spreadsheet, table, seedRecords) {
  const headers = getHeaders(table);
  let sheet = spreadsheet.getSheetByName(table);
  const isNew = !sheet;
  if (!sheet) sheet = spreadsheet.insertSheet(table);

  const existingHeaders = sheet.getLastRow()
    ? sheet.getRange(1, 1, 1, Math.max(headers.length, sheet.getLastColumn())).getDisplayValues()[0]
    : [];
  if (!existingHeaders.length || existingHeaders.every(function (value) { return !value; })) {
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  } else {
    const existingCount = existingHeaders.reduce(function (last, value, index) {
      return value ? index + 1 : last;
    }, 0);
    const matchesExpectedPrefix = existingCount <= headers.length &&
      headers.slice(0, existingCount).every(function (header, index) {
        return existingHeaders[index] === header;
      });
    if (!matchesExpectedPrefix) {
      throw new Error('The "' + table + '" tab has unexpected columns. Restore the expected header row without deleting existing data.');
    }
    if (existingCount < headers.length) {
      sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    }
  }

  if (isNew && seedRecords.length) {
    const rows = seedRecords.map(function (item) {
      const record = normalizeRecord(table, item);
      return rowValues(table, record);
    });
    sheet.getRange(2, 1, rows.length, headers.length).setValues(rows);
  }
  return sheet;
}

function normalizeRecord(table, input) {
  const headers = getHeaders(table);
  const now = new Date().toISOString();
  const record = {};
  headers.forEach(function (header) {
    if (Object.prototype.hasOwnProperty.call(input, header)) record[header] = input[header];
  });
  if (headers.indexOf('id') !== -1 && !record.id) record.id = Utilities.getUuid();
  if (headers.indexOf('created_at') !== -1 && !record.created_at) record.created_at = now;
  if (headers.indexOf('updated_at') !== -1) record.updated_at = now;
  if (headers.indexOf('status') !== -1 && !record.status) record.status = table === 'enquiries' ? 'New' : 'new';
  return record;
}

function encodeValue(value) {
  if (value === null || value === undefined) return '';
  return Array.isArray(value) ? JSON.stringify(value) : value;
}

function decodeValue(field, value) {
  if (value === '') return null;
  if (ARRAY_FIELDS.has(field)) {
    try { return JSON.parse(value); } catch (error) { return []; }
  }
  if (BOOLEAN_FIELDS.has(field)) return value === true || value === 'TRUE';
  return value;
}

function rowValues(table, record) {
  return getHeaders(table).map(function (header) {
    return encodeValue(record[header]);
  });
}

function readRecords(sheet, table) {
  const headers = getHeaders(table);
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return [];
  return sheet.getRange(2, 1, lastRow - 1, headers.length).getValues()
    .map(function (values) {
      const record = {};
      headers.forEach(function (header, index) {
        record[header] = decodeValue(header, values[index]);
      });
      return record;
    })
    .filter(function (record) {
      return Object.keys(record).some(function (key) { return record[key] !== null && record[key] !== ''; });
    });
}

function recordKey(table, record) {
  return String(record.id || record.slug || record.key || '');
}

function updateRecord(sheet, table, id, updates) {
  const headers = getHeaders(table);
  const records = readRecords(sheet, table);
  const index = records.findIndex(function (record) { return recordKey(table, record) === String(id); });
  if (index === -1) return false;
  const record = Object.assign({}, records[index], updates);
  const normalized = normalizeRecord(table, record);
  sheet.getRange(index + 2, 1, 1, headers.length).setValues([rowValues(table, normalized)]);
  return true;
}

function deleteRecord(sheet, table, id) {
  const records = readRecords(sheet, table);
  const index = records.findIndex(function (record) { return recordKey(table, record) === String(id); });
  if (index === -1) return false;
  sheet.deleteRow(index + 2);
  return true;
}
