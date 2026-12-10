const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const phoneRe = /^[+()\-\s\d]{7,18}$/;

// Shared by the browser form and the API routes.
export function validateLead(v) {
  const e = {};
  if (!v.full_name || v.full_name.trim().length < 2) e.full_name = 'Please enter your full name.';
  if (!emailRe.test((v.email || '').trim())) e.email = 'Please enter a valid email address.';
  if (!phoneRe.test((v.phone || '').trim())) e.phone = 'Please enter a valid mobile number.';
  if (v.resume_url && !/^https?:\/\//i.test(v.resume_url.trim())) e.resume_url = 'Resume link must start with http:// or https://';
  return e;
}
