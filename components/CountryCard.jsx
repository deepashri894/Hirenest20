import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const gradients = [
  'from-sky-700 to-brand-dark', 'from-brand to-indigo-900', 'from-orange-500 to-brand-dark', 'from-teal-600 to-brand-dark',
  'from-amber-600 to-brand-dark', 'from-cyan-600 to-brand-dark', 'from-rose-600 to-brand-dark',
];

const destinationImages = {
  kuwait: '/destinations-kuwait.jpg',
  thailand: '/destinations-thailand.jpg',
  dubai: '/destinations-dubai.jpg',
  mauritius: '/destinations-mauritius.jpg',
  india: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/India_Gate_in_New_Delhi_03-2016.jpg?width=1200',
  maldives: '/destinations-maldives.jpg',
  'hong-kong': '/destinations-hong-kong.jpg',
};

export default function CountryCard({ country, index = 0 }) {
  const imageUrl = country.image_url || destinationImages[country.slug];
  return (
    <article className="group card overflow-hidden transition duration-300 hover:-translate-y-1.5 hover:shadow-lift">
      <div className={`relative h-48 overflow-hidden bg-gradient-to-br ${gradients[index % gradients.length]}`}>
        {imageUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={imageUrl} alt={`Famous destination in ${country.name}`} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-110" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/70 to-transparent" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`https://flagcdn.com/w80/${country.code}.png`} alt={`${country.name} flag`} width="48" height="32" loading="lazy"
          className="absolute left-4 top-4 h-8 w-12 rounded-md object-cover shadow-md ring-2 ring-white" />
        <p className="absolute bottom-4 left-4 rounded-full border border-white/20 bg-brand-dark/35 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur-sm">{country.tagline}</p>
      </div>
      <div className="p-6 sm:p-7">
        <h3 className="text-xl font-bold">{country.name}</h3>
        <p className="mt-2 text-sm text-slate-600">{country.description}</p>
        <Link href={`/placements#${country.slug}`} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand transition group-hover:text-accent">
          Explore Opportunities <ArrowRight size={16} className="transition group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  );
}
