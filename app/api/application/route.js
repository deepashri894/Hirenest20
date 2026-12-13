import { handleSubmit } from '@/lib/submit';

const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function POST(request) {
  return handleSubmit(request, 'applications', (b) => ({
    job_id: uuid.test(b.job_id || '') ? b.job_id : null, // sample jobs have non-uuid ids
    job_title: b.job_title, country: b.country, full_name: b.full_name, email: b.email, phone: b.phone,
    qualification: b.qualification, experience: b.experience, resume_url: b.resume_url, message: b.message, source: b.source || 'job',
  }));
}
