'use client';
import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import { LayoutDashboard, Briefcase, FileText, GraduationCap, Globe2, Home, Inbox as InboxIcon, LogOut, MessageSquare, Quote } from 'lucide-react';
import { getBrowserSupabase, isSupabaseConfigured } from '@/lib/supabase/client';
import ResourceManager from '@/components/admin/ResourceManager';
import Inbox from '@/components/admin/Inbox';
import Overview from '@/components/admin/Overview';
import { countries as seedCountries } from '@/lib/seed';

const tabs = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'jobs', label: 'Jobs', icon: Briefcase },
  { id: 'applications', label: 'Applications', icon: FileText },
  { id: 'enquiries', label: 'Enquiries', icon: InboxIcon },
  { id: 'internships', label: 'Internships', icon: GraduationCap },
  { id: 'countries', label: 'Countries', icon: Globe2 },
  { id: 'testimonials', label: 'Testimonials', icon: Quote },
  { id: 'content', label: 'Homepage', icon: Home },
];

function Login({ sb, onDone }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault(); setBusy(true); setError('');
    const { data, error } = await sb.auth.signInWithPassword({ email, password });
    if (error) { setError('Invalid email or password.'); setBusy(false); return; }
    const { data: adm } = await sb.from('admins').select('user_id').eq('user_id', data.user.id).maybeSingle();
    if (!adm) { await sb.auth.signOut(); setError('This account is not authorised as an admin.'); setBusy(false); return; }
    onDone();
  }
  return (
    <div className="flex min-h-screen items-center justify-center bg-brand-light px-4">
      <form onSubmit={submit} className="card w-full max-w-sm space-y-4 p-8">
        <Image src="/logo-icon.png" alt="HireNest" width={112} height={72} className="mx-auto h-[72px] w-auto" />
        <h1 className="text-center text-2xl font-extrabold">Admin Login</h1>
        <div><label className="label" htmlFor="em">Email</label><input id="em" type="email" required className="input" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="username" /></div>
        <div><label className="label" htmlFor="pw">Password</label><input id="pw" type="password" required className="input" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" /></div>
        {error && <p className="text-sm text-red-600" role="alert">{error}</p>}
        <button className="btn-blue w-full" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
      </form>
    </div>
  );
}

export default function Admin() {
  const sb = useMemo(() => getBrowserSupabase(), []);
  const [state, setState] = useState('loading'); // loading | out | in
  const [tab, setTab] = useState('overview');

  async function check() {
    if (!sb) return setState('out');
    const { data } = await sb.auth.getUser();
    if (!data?.user) return setState('out');
    const { data: adm } = await sb.from('admins').select('user_id').eq('user_id', data.user.id).maybeSingle();
    setState(adm ? 'in' : 'out');
  }
  useEffect(() => { check(); }, []); // eslint-disable-line

  if (!isSupabaseConfigured) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-brand-light p-6">
        <div className="card max-w-lg p-8">
          <h1 className="text-2xl font-extrabold">Admin setup required</h1>
          <p className="mt-3 text-slate-600">Add <code>NEXT_PUBLIC_SUPABASE_URL</code> and <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> to <code>.env.local</code>, run <code>supabase/schema.sql</code> in your Supabase project, then restart the server. See README.md.</p>
        </div>
      </div>
    );
  }
  if (state === 'loading') return <div className="flex min-h-screen items-center justify-center text-slate-400">Loading…</div>;
  if (state === 'out') return <Login sb={sb} onDone={check} />;

  const countryOptions = seedCountries.map((c) => ({ value: c.slug, label: c.name }));
  const logout = async () => { await sb.auth.signOut(); setState('out'); };

  const activeTab = tabs.find((item) => item.id === tab);

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-brand-dark text-white">
        <div className="container-x flex h-[68px] items-center justify-between">
          <span className="flex items-center gap-2 font-display text-lg font-bold"><MessageSquare size={20} className="text-accent" /> HireNest <span className="font-medium text-sky-200">Admin</span></span>
          <div className="flex items-center gap-4 text-sm"><a href="/" target="_blank" rel="noopener noreferrer" className="hover:text-accent">View site</a>
            <button onClick={logout} className="flex items-center gap-1 hover:text-accent"><LogOut size={16} /> <span className="hidden sm:inline">Logout</span></button></div>
        </div>
      </header>
      <div className="container-x grid gap-6 py-6 lg:grid-cols-[230px_minmax(0,1fr)] lg:gap-8 lg:py-8">
        <aside className="self-start lg:sticky lg:top-6">
          <div className="mb-3 hidden px-3 text-xs font-bold uppercase tracking-[0.16em] text-slate-400 lg:block">Workspace</div>
          <nav className="flex gap-2 overflow-x-auto rounded-2xl border border-slate-100 bg-white p-2 shadow-card lg:flex-col lg:overflow-visible" aria-label="Admin sections">
            {tabs.map((t) => (
              <button key={t.id} onClick={() => setTab(t.id)}
                className={`flex items-center gap-3 whitespace-nowrap rounded-xl px-4 py-3 text-sm font-semibold transition ${tab === t.id ? 'bg-brand text-white shadow-md shadow-brand/15' : 'text-slate-600 hover:bg-brand-light hover:text-brand'}`}>
                <t.icon size={17} />{t.label}
              </button>
            ))}
          </nav>
          <div className="mt-5 hidden rounded-2xl border border-brand/10 bg-white p-4 lg:block">
            <p className="text-xs font-bold uppercase tracking-wide text-slate-400">Signed in</p>
            <p className="mt-1 text-sm font-semibold text-brand-dark">HireNest administrator</p>
            <p className="mt-1 text-xs text-slate-500">Manage content and candidate activity.</p>
          </div>
        </aside>
        <main className="min-w-0">
          {tab !== 'overview' && (
            <div className="mb-6">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand">Admin workspace</p>
              <h1 className="mt-1 text-2xl font-extrabold">{activeTab?.label}</h1>
              <p className="mt-1 text-sm text-slate-500">Manage your HireNest {activeTab?.label.toLowerCase()}.</p>
            </div>
          )}
          <div key={tab}>
          {tab === 'overview' && <Overview sb={sb} onNavigate={setTab} />}
          {tab === 'jobs' && <ResourceManager sb={sb} table="jobs" title="Job vacancies" hint="Add, edit or remove vacancies. Untick “Active” to hide a job."
            columns={['title', 'country_slug', 'industry', 'job_type', 'is_active']}
            fields={[
              { name: 'title', label: 'Job title', required: true },
              { name: 'country_slug', label: 'Country', type: 'select', options: countryOptions, required: true },
              { name: 'industry', label: 'Industry' }, { name: 'experience', label: 'Experience required (e.g. Fresher, 1-2 years)' },
              { name: 'job_type', label: 'Employment type (Full-time, Contract…)' },
              { name: 'description', label: 'Description', type: 'textarea' }, { name: 'requirements', label: 'Requirements', type: 'textarea' },
              { name: 'is_active', label: 'Active (visible on site)', type: 'bool' }, { name: 'is_sample', label: 'Sample / placeholder', type: 'bool' },
            ]} />}
          {tab === 'applications' && <Inbox sb={sb} table="applications" title="Candidate applications"
            fields={['job_title', 'country', 'full_name', 'email', 'phone', 'qualification', 'experience', 'resume_url', 'message']} />}
          {tab === 'enquiries' && <Inbox sb={sb} table="enquiries" title="Contact enquiries"
            fields={['source', 'country', 'job_role', 'full_name', 'email', 'phone', 'qualification', 'experience', 'message']} />}
          {tab === 'internships' && <ResourceManager sb={sb} table="internships" title="Internship listings"
            columns={['title', 'field', 'location', 'duration', 'is_active']}
            fields={[
              { name: 'title', label: 'Title', required: true }, { name: 'field', label: 'Field' }, { name: 'location', label: 'Location' },
              { name: 'duration', label: 'Duration' }, { name: 'eligibility', label: 'Eligibility' },
              { name: 'description', label: 'Description', type: 'textarea' }, { name: 'is_active', label: 'Active', type: 'bool' },
            ]} />}
          {tab === 'countries' && <ResourceManager sb={sb} table="countries" pk="slug" order="sort" ascending canCreate={false} canDelete={false} title="Country information"
            hint="Update descriptions, job categories and landmark image URLs."
            columns={['name', 'tagline', 'categories']}
            fields={[
              { name: 'slug', label: 'Slug (cannot change)', immutable: true }, { name: 'name', label: 'Name', required: true },
              { name: 'code', label: 'ISO flag code (e.g. ae)' }, { name: 'tagline', label: 'Tagline' },
              { name: 'image_url', label: 'Landmark image URL' }, { name: 'sort', label: 'Sort order' },
              { name: 'description', label: 'Short description', type: 'textarea' }, { name: 'details', label: 'Detailed description', type: 'textarea' },
              { name: 'categories', label: 'Job categories', type: 'list' },
            ]} />}
          {tab === 'testimonials' && <ResourceManager sb={sb} table="testimonials" title="Testimonials" hint="Only add genuine testimonials with the candidate’s consent."
            columns={['name', 'country', 'is_sample', 'is_active']}
            fields={[
              { name: 'name', label: 'Candidate name', required: true }, { name: 'country', label: 'Country' }, { name: 'photo_url', label: 'Photo URL' },
              { name: 'quote', label: 'Testimonial', type: 'textarea', required: true },
              { name: 'is_sample', label: 'Sample / placeholder', type: 'bool' }, { name: 'is_active', label: 'Active', type: 'bool' },
            ]} />}
          {tab === 'content' && <ResourceManager sb={sb} table="site_content" pk="key" order="key" ascending title="Homepage content"
            hint="Keys used: hero_title, hero_subtitle, trust_statement, cta_title, cta_text. Add a row with one of these keys to override the default."
            columns={['key', 'value']} canDelete
            fields={[{ name: 'key', label: 'Key', required: true, immutable: true }, { name: 'value', label: 'Value', type: 'textarea' }]} />}
          </div>
        </main>
      </div>
    </div>
  );
}
