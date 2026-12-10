export const site = {
  name: 'HireNest',
  tagline: 'Connecting Talent to Global Opportunities.',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://www.example.com',
  phone: process.env.NEXT_PUBLIC_PHONE || '+91 63610 72940',
  whatsapp: (process.env.NEXT_PUBLIC_WHATSAPP || '916361072940').replace(/\D/g, ''),
  email: process.env.NEXT_PUBLIC_EMAIL || 'hrhiringgroups@gmail.com',
  address: process.env.NEXT_PUBLIC_ADDRESS || 'Hirenest Placements, 2nd Floor K.P Complex, Near Bank of Baroda, Main road, Puttur taluk, Dakshina Kannada - 574201',
  mapEmbed: process.env.NEXT_PUBLIC_MAP_EMBED_URL || '',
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
