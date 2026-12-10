import { handleSubmit } from '@/lib/submit';

export function POST(request) {
  return handleSubmit(request, 'enquiries', (b) => ({
    full_name: b.full_name, email: b.email, phone: b.phone, country: b.country, job_role: b.job_role,
    qualification: b.qualification, experience: b.experience, message: b.message, source: b.source || 'contact',
  }));
}
