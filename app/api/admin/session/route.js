import { NextResponse } from 'next/server';
import { isAdminAuthConfigured, verifyAdminRequest } from '@/lib/admin-auth';
import { isGoogleSheetsConfigured } from '@/lib/google-sheets';

export function GET(request) {
  return NextResponse.json({
    configured: isAdminAuthConfigured() && isGoogleSheetsConfigured(),
    authenticated: verifyAdminRequest(request),
  });
}
