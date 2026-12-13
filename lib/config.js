const defaultAddress =
  'Hirenest Placements, 2nd Floor K.P Complex, Near Bank of Baroda, Main road, Puttur taluk, Dakshina Kannada - 574201';
const address = process.env.NEXT_PUBLIC_ADDRESS || defaultAddress;
const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
const siteUrl = configuredSiteUrl
  ? (/^https?:\/\//i.test(configuredSiteUrl) ? configuredSiteUrl : `https://${configuredSiteUrl}`)
  : 'https://www.hirenestplacements.com';

export const site = {
  name: 'HireNest',
  tagline: 'Connecting Talent to Global Opportunities.',
  url: siteUrl,
  phone: process.env.NEXT_PUBLIC_PHONE || '+91 63610 72940',
  whatsapp: (process.env.NEXT_PUBLIC_WHATSAPP || '916361072940').replace(/\D/g, ''),
  email: process.env.NEXT_PUBLIC_EMAIL || 'hrhiringgroups@gmail.com',
  address,
  mapEmbed:
    process.env.NEXT_PUBLIC_MAP_EMBED_URL ||
    `https://maps.google.com/maps?q=${encodeURIComponent(address)}&t=&z=16&ie=UTF8&iwloc=&output=embed`,
  instagram: process.env.NEXT_PUBLIC_INSTAGRAM || 'https://www.instagram.com/hirenest_20/',
  hours: 'Mon-Sat, 10:00 AM - 4:00 PM (Sunday closed)',
};

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/placements', label: 'International Placements' },
  { href: '/jobs', label: 'Jobs' },
  { href: '/internships', label: 'Internships' },
  { href: '/contact', label: 'Contact' },
];
