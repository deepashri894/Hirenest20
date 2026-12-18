import { randomUUID } from 'node:crypto';
import { NextResponse } from 'next/server';
import { uploadTestimonialImage } from '@/lib/google-sheets';
import { verifyAdminRequest } from '@/lib/admin-auth';

export const runtime = 'nodejs';

const maxImageSize = 3 * 1024 * 1024;
const extensions = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
};

function detectImageType(bytes) {
  if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return 'image/jpeg';
  if (bytes.length >= 8 && bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))) return 'image/png';
  if (bytes.length >= 12 && bytes.toString('ascii', 0, 4) === 'RIFF' && bytes.toString('ascii', 8, 12) === 'WEBP') return 'image/webp';
  return null;
}

export async function POST(request) {
  if (!verifyAdminRequest(request)) {
    return NextResponse.json({ error: 'Please sign in again.' }, { status: 401 });
  }

  let formData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ error: 'Invalid image upload.' }, { status: 400 });
  }

  const file = formData.get('file');
  if (!file || typeof file.arrayBuffer !== 'function') {
    return NextResponse.json({ error: 'Choose an image to upload.' }, { status: 400 });
  }
  if (file.size === 0 || file.size > maxImageSize) {
    return NextResponse.json({ error: 'Image must be between 1 byte and 3 MB.' }, { status: 400 });
  }

  try {
    const bytes = Buffer.from(await file.arrayBuffer());
    const mimeType = detectImageType(bytes);
    if (!mimeType || file.type !== mimeType) {
      return NextResponse.json({ error: 'Upload a valid JPEG, PNG, or WebP image.' }, { status: 400 });
    }

    const result = await uploadTestimonialImage(
      `testimonial-${randomUUID()}.${extensions[mimeType]}`,
      mimeType,
      bytes.toString('base64'),
    );
    return NextResponse.json({ url: result.url });
  } catch (error) {
    console.error('Testimonial image upload failed:', error);
    return NextResponse.json({ error: error.message || 'Unable to upload image.' }, { status: 500 });
  }
}
