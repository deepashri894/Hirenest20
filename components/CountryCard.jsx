'use client';
import Link from 'next/link';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

const gradients = [
  'from-sky-700 to-brand-dark',
  'from-brand to-indigo-900',
  'from-orange-500 to-brand-dark',
  'from-teal-600 to-brand-dark',
  'from-amber-600 to-brand-dark',
  'from-cyan-600 to-brand-dark',
  'from-rose-600 to-brand-dark',
];

const destinationImages = {
  kuwait: '/destinations-kuwait.jpg',
  thailand: '/destinations-thailand.jpg',
  dubai: '/destinations-dubai.jpg',
  mauritius: '/destinations-mauritius.jpg',
  india: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/India_Gate_in_New_Delhi_03-2016.jpg?width=1200',
  maldives: '/destinations-maldives.jpg',
  'hong-kong': '/destinations-hong-kong.jpg',
  germany: '/destinations-germany.png',
  oman: '/destinations-oman.png',
  saudi: '/destinations-saudi-arabia.png',
  'saudi-arabia': '/destinations-saudi-arabia.png',
};

export default function CountryCard({ country, index = 0 }) {
  const countrySlug = String(country.slug || '').trim().toLowerCase();
  const countryName = String(country.name || '').trim().toLowerCase();
  const imageUrl = countrySlug === 'oman' || countryName === 'oman'
    ? destinationImages.oman
    : ['saudi', 'saudi-arabia'].includes(countrySlug) || ['saudi', 'saudi arabia'].includes(countryName)
      ? destinationImages['saudi-arabia']
      : country.image_url || destinationImages[countrySlug];
  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="group card relative h-full overflow-hidden border border-slate-100 transition-all duration-300 hover:border-brand/25 hover:shadow-lift"
    >
      <div className={`relative h-48 overflow-hidden bg-gradient-to-br ${gradients[index % gradients.length]}`}>
        {imageUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={imageUrl}
            alt={`Famous destination in ${country.name}`}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/70 to-transparent transition-opacity duration-300 group-hover:opacity-90" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {country.code && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={`https://flagcdn.com/w80/${country.code}.png`}
            alt={`${country.name} flag`}
            width="48"
            height="32"
            loading="lazy"
            className="absolute left-4 top-4 h-8 w-12 rounded-md object-cover shadow-md ring-2 ring-white transition-transform duration-300 ease-out group-hover:scale-110"
          />
        )}
        <p className="absolute bottom-4 left-4 rounded-full border border-white/20 bg-brand-dark/35 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur-sm transition-colors duration-300 group-hover:border-white/40 group-hover:bg-brand-dark/55">
          {country.tagline}
        </p>
      </div>
      <div className="p-6 sm:p-7">
        <h3 className="text-xl font-bold transition-colors duration-200 group-hover:text-brand">{country.name}</h3>
        <p className="mt-2 text-sm text-slate-600">{country.description}</p>
        <Link
          href={`/placements#${country.slug}`}
          className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand transition-colors duration-200 group-hover:text-accent"
        >
          Explore Opportunities <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" />
        </Link>
      </div>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-brand to-accent transition-transform duration-300 ease-out group-hover:scale-x-100"
      />
    </motion.article>
  );
}
