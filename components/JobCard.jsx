'use client';
import Link from 'next/link';
import { motion } from 'motion/react';
import { Briefcase, Clock, Factory, MapPin } from 'lucide-react';

export default function JobCard({ job, countryName }) {
  return (
    <motion.article
      whileHover={{ y: -5 }}
      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
      className="card flex min-h-full flex-col border border-slate-100 p-6 transition-all duration-300 hover:border-brand/20 hover:shadow-lift sm:p-7"
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-lg font-bold leading-snug">{job.title}</h3>
        {job.is_sample && (
          <span className="shrink-0 rounded-full bg-green-50 px-2.5 py-1 text-xs font-semibold text-green-800">
            Currently Hiring
          </span>
        )}
      </div>
      <ul className="mt-5 space-y-3 border-t border-slate-100 pt-4 text-sm text-slate-600">
        <li className="flex items-center gap-2.5">
          <MapPin size={15} className="shrink-0 text-brand" />
          {countryName}
        </li>
        <li className="flex items-center gap-2.5">
          <Factory size={15} className="shrink-0 text-brand" />
          {job.industry}
        </li>
        <li className="flex items-center gap-2.5">
          <Briefcase size={15} className="shrink-0 text-brand" />
          {job.experience}
        </li>
        <li className="flex items-center gap-2.5">
          <Clock size={15} className="shrink-0 text-brand" />
          {job.job_type}
        </li>
      </ul>
      <div className="mt-6 flex gap-3 pt-2">
        <Link href={`/jobs/${job.id}#apply`} className="btn-primary flex-1 !py-2.5">
          Apply Now
        </Link>
        <Link href={`/jobs/${job.id}`} className="btn-outline-dark !py-2.5">
          Details
        </Link>
      </div>
    </motion.article>
  );
}
