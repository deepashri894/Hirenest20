// Fallback content used until Google Sheets is connected / real content is added from the admin dashboard.
// Everything marked is_sample is placeholder content and is labelled as such on the site.

export const countries = [
  { slug: 'kuwait', name: 'Kuwait', code: 'kw', sort: 1, tagline: 'Gateway to the Gulf',
    description: 'A thriving Gulf economy with demand across hospitality, retail, healthcare and services.',
    details: 'Kuwait offers structured employment opportunities in a fast-growing Gulf market. HireNest guides candidates through profile preparation and placement assistance.',
    categories: ['Hospitality', 'Retail', 'Healthcare', 'Administration'], image_url: '/destinations-kuwait.jpg' },
  { slug: 'thailand', name: 'Thailand', code: 'th', sort: 2, tagline: 'Land of Smiles',
    description: 'A global tourism hub with strong opportunities in hospitality and customer service.',
    details: 'Thailand’s tourism and hospitality sector offers career pathways for freshers and trained professionals alike.',
    categories: ['Hospitality', 'Tourism', 'Customer Service', 'Food & Beverage'], image_url: '/destinations-thailand.jpg' },
  { slug: 'dubai', name: 'Dubai (UAE)', code: 'ae', sort: 3, tagline: 'City of Possibilities',
    description: 'A world-class business and tourism capital with diverse career opportunities.',
    details: 'Dubai is one of the world’s most dynamic employment markets, spanning hospitality, retail, logistics, and corporate services.',
    categories: ['Hospitality', 'Retail', 'Logistics', 'Corporate Services'], image_url: '/destinations-dubai.jpg' },
  { slug: 'mauritius', name: 'Mauritius', code: 'mu', sort: 4, tagline: 'The Island Paradise',
    description: 'Premier resorts and hotels offering internships and hospitality placements.',
    details: 'Mauritius is known for its luxury resorts and hospitality management opportunities, including internship programmes.',
    categories: ['Hotel Management', 'Resort Operations', 'Food & Beverage', 'Front Office'], image_url: '/destinations-mauritius.jpg' },
  { slug: 'india', name: 'India', code: 'in', sort: 5, tagline: 'Careers at Home',
    description: 'Domestic placement support for students, freshers and experienced professionals.',
    details: 'HireNest also supports candidates seeking employment within India across a range of industries.',
    categories: ['IT & Software', 'Hospitality', 'Sales & Marketing', 'Administration'], image_url: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/India_Gate_in_New_Delhi_03-2016.jpg?width=1200' },
  { slug: 'maldives', name: 'Maldives', code: 'mv', sort: 6, tagline: 'Resort Careers',
    description: 'Luxury island resorts with opportunities in hospitality and guest services.',
    details: 'The Maldives hospitality industry offers rewarding careers in resort operations and guest experience.',
    categories: ['Resort Operations', 'Housekeeping', 'Food & Beverage', 'Guest Services'], image_url: '/destinations-maldives.jpg' },
  { slug: 'hong-kong', name: 'Hong Kong', code: 'hk', sort: 7, tagline: 'Asia’s World City',
    description: 'A leading international finance and services hub with varied opportunities.',
    details: 'Hong Kong’s global business environment provides opportunities across hospitality, retail, and professional services.',
    categories: ['Hospitality', 'Retail', 'Finance Support', 'Customer Service'], image_url: '/destinations-hong-kong.jpg' },
  { slug: 'germany', name: 'Germany', code: 'de', sort: 8, tagline: 'Careers in Europe',
    description: 'A major European economy with opportunities across engineering, technology, healthcare and hospitality.',
    details: 'Germany offers opportunities across industries including engineering, technology, healthcare, logistics and hospitality. Available roles and requirements depend on current openings.',
    categories: ['Engineering', 'Information Technology', 'Healthcare', 'Logistics', 'Hospitality'], image_url: '/destinations-germany.png' },
];

export const jobs = [
  { id: 'sample-1', title: 'Hospitality Associate (Sample)', country_slug: 'mauritius', industry: 'Hospitality', experience: 'Fresher', job_type: 'Full-time',
    description: 'SAMPLE LISTING. Placeholder shown until real vacancies are added from the admin dashboard.', requirements: 'Replace with real requirements.', is_active: true, is_sample: true },
  { id: 'sample-2', title: 'Front Office Executive (Sample)', country_slug: 'dubai', industry: 'Hospitality', experience: '1-2 years', job_type: 'Full-time',
    description: 'SAMPLE LISTING. Placeholder shown until real vacancies are added from the admin dashboard.', requirements: 'Replace with real requirements.', is_active: true, is_sample: true },
  { id: 'sample-3', title: 'Customer Service Representative (Sample)', country_slug: 'india', industry: 'Customer Service', experience: 'Fresher', job_type: 'Full-time',
    description: 'SAMPLE LISTING. Placeholder shown until real vacancies are added from the admin dashboard.', requirements: 'Replace with real requirements.', is_active: true, is_sample: true },
  { id: 'sample-4', title: 'Resort Services Trainee (Sample)', country_slug: 'maldives', industry: 'Hospitality', experience: 'Fresher', job_type: 'Internship',
    description: 'SAMPLE LISTING. Placeholder shown until real vacancies are added from the admin dashboard.', requirements: 'Replace with real requirements.', is_active: true, is_sample: true },
  { id: 'sample-5', title: 'Retail Sales Associate (Sample)', country_slug: 'kuwait', industry: 'Retail', experience: '1-2 years', job_type: 'Contract',
    description: 'SAMPLE LISTING. Placeholder shown until real vacancies are added from the admin dashboard.', requirements: 'Replace with real requirements.', is_active: true, is_sample: true },
  { id: 'sample-6', title: 'Food & Beverage Service Staff (Sample)', country_slug: 'thailand', industry: 'Food & Beverage', experience: 'Fresher', job_type: 'Full-time',
    description: 'SAMPLE LISTING. Placeholder shown until real vacancies are added from the admin dashboard.', requirements: 'Replace with real requirements.', is_active: true, is_sample: true },
];

export const internships = [
  { id: 'sample-i1', title: 'Hospitality Management Internship (Sample)', field: 'Hospitality', duration: 'To be confirmed', location: 'Mauritius',
    description: 'SAMPLE LISTING. Real internship programmes will be published here by the HireNest team.', eligibility: 'To be confirmed', is_active: true },
  { id: 'sample-i2', title: 'Hotel Operations Training (Sample)', field: 'Hotel Operations', duration: 'To be confirmed', location: 'To be confirmed',
    description: 'SAMPLE LISTING. Real internship programmes will be published here by the HireNest team.', eligibility: 'To be confirmed', is_active: true },
];

export const testimonials = [
  { id: 'sample-t1', name: 'Candidate Name', country: 'Country', quote: 'Placeholder testimonial. A genuine candidate story will appear here once shared with consent.', photo_url: '', is_sample: true, is_active: true },
  { id: 'sample-t2', name: 'Candidate Name', country: 'Country', quote: 'Placeholder testimonial. A genuine candidate story will appear here once shared with consent.', photo_url: '', is_sample: true, is_active: true },
  { id: 'sample-t3', name: 'Candidate Name', country: 'Country', quote: 'Placeholder testimonial. A genuine candidate story will appear here once shared with consent.', photo_url: '', is_sample: true, is_active: true },
];

export const content = {
  hero_title: 'Your Global Career Journey Starts Here.',
  hero_subtitle: 'Explore international job opportunities and take the next step towards a successful career with HireNest.',
  trust_statement: 'Connecting Talent with Opportunities Across Borders.',
  cta_title: 'Ready to Take Your Career Beyond Borders?',
  cta_text: 'Let HireNest help you explore new career opportunities and build your future.',
};
