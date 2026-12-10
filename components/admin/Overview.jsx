'use client';
import { useCallback, useEffect, useState } from 'react';
import { ArrowDownRight, ArrowRight, BriefcaseBusiness, Clock3, FileText, Inbox, MapPin, Plus, TrendingUp } from 'lucide-react';

const cards = [
  { key: 'jobs', label: 'Active vacancies', icon: BriefcaseBusiness, tone: 'bg-sky-50 text-brand' },
  { key: 'applications', label: 'Applications', icon: FileText, tone: 'bg-amber-50 text-accent-dark' },
  { key: 'enquiries', label: 'Enquiries', icon: Inbox, tone: 'bg-emerald-50 text-emerald-700' },
  { key: 'internships', label: 'Active internships', icon: TrendingUp, tone: 'bg-violet-50 text-violet-700' },
];

export default function Overview({ sb, onNavigate }) {
  const [summary, setSummary] = useState(null);
  const [recent, setRecent] = useState([]);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    const results = await Promise.all([
      sb.from('jobs').select('id', { count: 'exact', head: true }).eq('is_active', true),
      sb.from('applications').select('id', { count: 'exact', head: true }),
      sb.from('enquiries').select('id', { count: 'exact', head: true }),
      sb.from('internships').select('id', { count: 'exact', head: true }).eq('is_active', true),
      sb.from('applications').select('id, full_name, job_title, status, created_at').order('created_at', { ascending: false }).limit(5),
      sb.from('enquiries').select('id, full_name, job_role, status, created_at').order('created_at', { ascending: false }).limit(5),
    ]);

    const failed = results.find((result) => result.error);
    if (failed) {
      setError(failed.error.message);
      return;
    }

    setError('');
    setSummary({
      jobs: results[0].count,
      applications: results[1].count,
      enquiries: results[2].count,
      internships: results[3].count,
    });
    setRecent([
      ...results[4].data.map((row) => ({ ...row, detail: row.job_title, type: 'Application', target: 'applications' })),
      ...results[5].data.map((row) => ({ ...row, detail: row.job_role, type: 'Enquiry', target: 'enquiries' })),
    ].sort((a, b) => new Date(b.created_at) - new Date(a.created_at)).slice(0, 6));
  }, [sb]);

  useEffect(() => { load(); }, [load]);

  return (
    <div className="space-y-7">
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-dark via-brand to-sky-700 p-7 text-white shadow-lift sm:p-9">
        <div className="absolute -right-10 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" aria-hidden />
        <div className="relative max-w-2xl">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-sky-100">Admin workspace</p>
          <h1 className="text-3xl font-extrabold !text-white sm:text-4xl">Welcome to HireNest</h1>
          <p className="mt-3 max-w-xl leading-relaxed text-sky-100">Manage opportunities, review candidate activity and keep your public website up to date.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button onClick={() => onNavigate('jobs')} className="btn-primary !min-h-10 !px-4 !py-2"><Plus size={16} /> Add a vacancy</button>
            <button onClick={() => onNavigate('applications')} className="btn-outline !min-h-10 !px-4 !py-2">Review applications <ArrowRight size={16} /></button>
          </div>
        </div>
      </section>

      {error && <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">Dashboard data could not be loaded: {error}</p>}

      <section aria-label="Website overview">
        <div className="mb-4 flex items-end justify-between gap-3">
          <div><h2 className="text-xl font-bold">Overview</h2><p className="mt-1 text-sm text-slate-500">A snapshot of your HireNest website activity.</p></div>
          <span className="hidden items-center gap-1.5 text-xs font-medium text-slate-400 sm:inline-flex"><Clock3 size={14} /> Live data</span>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {cards.map(({ key, label, icon: Icon, tone }) => (
            <button key={key} onClick={() => onNavigate(key)} className="card group flex items-center gap-4 p-5 text-left transition hover:-translate-y-0.5 hover:shadow-lift">
              <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${tone}`}><Icon size={22} /></span>
              <span className="min-w-0 flex-1">
                <span className="block text-2xl font-extrabold text-brand-dark">{summary ? summary[key] ?? 0 : '—'}</span>
                <span className="mt-0.5 block text-sm text-slate-500">{label}</span>
              </span>
              <ArrowDownRight size={17} className="text-slate-300 transition group-hover:text-brand" />
            </button>
          ))}
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.4fr_0.8fr]">
        <div className="card overflow-hidden">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 sm:px-6">
            <div><h2 className="font-bold">Recent activity</h2><p className="mt-1 text-xs text-slate-500">Latest candidate applications and enquiries</p></div>
            <button onClick={() => onNavigate('applications')} className="inline-flex items-center gap-1 text-sm font-semibold text-brand hover:text-brand-dark">View inbox <ArrowRight size={15} /></button>
          </div>
          {recent.length ? (
            <div className="divide-y divide-slate-100">
              {recent.map((row) => (
                <button key={`${row.type}-${row.id}`} onClick={() => onNavigate(row.target)} className="flex w-full items-center gap-3 px-5 py-4 text-left transition hover:bg-brand-light/70 sm:px-6">
                  <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${row.type === 'Application' ? 'bg-sky-50 text-brand' : 'bg-emerald-50 text-emerald-700'}`}>
                    {row.type === 'Application' ? <FileText size={17} /> : <Inbox size={17} />}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold text-brand-dark">{row.full_name}</span>
                    <span className="mt-0.5 block truncate text-xs text-slate-500">{row.detail || row.type}</span>
                  </span>
                  <span className="hidden shrink-0 rounded-full bg-brand-light px-2.5 py-1 text-[11px] font-semibold capitalize text-slate-600 sm:inline-block">{row.status || 'new'}</span>
                  <span className="shrink-0 text-xs text-slate-400">{new Date(row.created_at).toLocaleDateString()}</span>
                </button>
              ))}
            </div>
          ) : (
            <div className="px-6 py-10 text-center text-sm text-slate-500">{summary ? 'No candidate activity yet. New submissions will appear here.' : 'Loading recent activity…'}</div>
          )}
        </div>

        <div className="space-y-4">
          <div className="card p-5 sm:p-6">
            <div className="flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent-dark"><MapPin size={19} /></span><div><h2 className="font-bold">Public website</h2><p className="text-xs text-slate-500">What candidates see</p></div></div>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">Your published jobs, internships and destination information are visible to visitors on the HireNest website.</p>
            <a href="/" target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand hover:text-brand-dark">Preview website <ArrowRight size={15} /></a>
          </div>
          <div className="rounded-2xl border border-brand/10 bg-brand-light p-5">
            <p className="text-sm font-bold text-brand-dark">Keep listings current</p>
            <p className="mt-1 text-sm leading-relaxed text-slate-600">Review active vacancies and close positions that are no longer available.</p>
            <button onClick={() => onNavigate('jobs')} className="mt-3 text-sm font-semibold text-brand hover:text-brand-dark">Manage vacancies <ArrowRight size={15} className="ml-1 inline" /></button>
          </div>
        </div>
      </section>
    </div>
  );
}
