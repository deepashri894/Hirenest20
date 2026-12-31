'use client';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import { LayoutDashboard, Briefcase, FileText, GraduationCap, Globe2, Home, Inbox as InboxIcon, Loader2, LogOut, Menu, MessageSquare, Quote, X } from 'lucide-react';
import ResourceManager from '@/components/admin/ResourceManager';
import Inbox from '@/components/admin/Inbox';
import Overview from '@/components/admin/Overview';
import { BrandLoader } from '@/components/BrandLoader';
import { adminRequest } from '@/components/admin/request';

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

function Login({ onDone }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault(); setBusy(true); setError('');
    try {
      const response = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Unable to sign in.');
      await onDone();
    } catch (loginError) { setError(loginError.message); }
    finally { setBusy(false); }
  }
  return (
    <div className="flex min-h-screen items-center justify-center bg-brand-light px-4">
      <motion.form
        initial={{ opacity: 0, y: 18, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        onSubmit={submit}
        className="card w-full max-w-sm space-y-4 p-8"
      >
        <Image src="/logo-icon.png" alt="HireNest" width={112} height={72} className="mx-auto h-[72px] w-auto" />
        <h1 className="text-center text-2xl font-extrabold">Admin Login</h1>
        <div><label className="label" htmlFor="em">Email</label><input id="em" type="email" required className="input" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="username" /></div>
        <div><label className="label" htmlFor="pw">Password</label><input id="pw" type="password" required className="input" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" /></div>
        <AnimatePresence>
          {error && (
            <motion.p
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className="text-sm text-red-600"
              role="alert"
            >
              {error}
            </motion.p>
          )}
        </AnimatePresence>
        <button className="btn-blue w-full" disabled={busy}>
          {busy && <Loader2 size={16} className="animate-spin" />}
          {busy ? 'Signing in…' : 'Sign in'}
        </button>
      </motion.form>
    </div>
  );
}

export default function Admin() {
  const [state, setState] = useState('loading'); // loading | out | in
  const [configured, setConfigured] = useState(true);
  const [tab, setTab] = useState('overview');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [countryOptions, setCountryOptions] = useState([]);
  const [countryOptionsError, setCountryOptionsError] = useState('');

  async function check() {
    try {
      const response = await fetch('/api/admin/session');
      const session = await response.json();
      setConfigured(session.configured);
      setState(session.authenticated ? 'in' : 'out');
    } catch {
      setConfigured(false);
      setState('out');
    }
  }
  useEffect(() => { check(); }, []); // eslint-disable-line

  useEffect(() => {
    if (state !== 'in' || tab !== 'jobs') return undefined;
    let active = true;
    setCountryOptionsError('');
    adminRequest('countries')
      .then(({ data }) => {
        if (active) {
          setCountryOptions(data.map((country) => ({ value: country.slug, label: country.name })));
        }
      })
      .catch((error) => {
        if (active) {
          setCountryOptions([]);
          setCountryOptionsError(error.message);
        }
      });
    return () => { active = false; };
  }, [state, tab]);

  const selectTab = (nextTab) => {
    setTab(nextTab);
    setMobileNavOpen(false);
  };

  if (!configured) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-brand-light p-6">
        <div className="card max-w-lg p-8">
          <h1 className="text-2xl font-extrabold">Admin setup required</h1>
          <p className="mt-3 text-slate-600">Configure the Google Apps Script URL, token, and admin credentials in <code>.env.local</code>, then restart the server. See README.md.</p>
        </div>
      </div>
    );
  }
  if (state === 'loading') return <BrandLoader label="Loading admin dashboard…" />;
  if (state === 'out') return <Login onDone={check} />;

  const logout = async () => {
    await fetch('/api/admin/logout', { method: 'POST' });
    setState('out');
  };

  const activeTab = tabs.find((item) => item.id === tab);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.25 }}
      className="min-h-screen bg-slate-50"
    >
      <header className="sticky top-0 z-40 bg-brand-dark text-white shadow-card">
        <div className="container-x flex h-[68px] items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileNavOpen((prev) => !prev)}
              aria-label="Toggle admin sidebar"
              aria-expanded={mobileNavOpen}
              className="rounded-xl bg-white/10 p-2 text-white transition hover:bg-white/20 lg:hidden"
            >
              {mobileNavOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
            <span className="flex items-center gap-2 font-display text-lg font-bold">
              <MessageSquare size={20} className="text-accent" /> HireNest <span className="font-medium text-sky-200">Admin</span>
            </span>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <a href="/" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-accent">View site</a>
            <button onClick={logout} className="flex items-center gap-1 transition-colors hover:text-accent"><LogOut size={16} /> <span className="hidden sm:inline">Logout</span></button>
          </div>
        </div>
      </header>

      {/* Mobile animated sidebar drawer */}
      <AnimatePresence>
        {mobileNavOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-brand-dark/45 backdrop-blur-sm lg:hidden"
            onClick={() => setMobileNavOpen(false)}
          >
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-72 flex-col bg-white p-4 shadow-lift"
              aria-label="Mobile admin navigation"
            >
              <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3">
                <span className="font-display text-base font-bold text-brand-dark">Workspace</span>
                <button type="button" onClick={() => setMobileNavOpen(false)} aria-label="Close sidebar" className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"><X size={18} /></button>
              </div>
              <nav className="flex flex-col gap-1.5">
                {tabs.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => selectTab(t.id)}
                    className={`flex items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-semibold transition-colors ${tab === t.id ? 'bg-brand text-white shadow-md shadow-brand/15' : 'text-slate-600 hover:bg-brand-light hover:text-brand'
                      }`}
                  >
                    <t.icon size={17} />{t.label}
                  </button>
                ))}
              </nav>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="container-x grid gap-6 py-6 lg:grid-cols-[230px_minmax(0,1fr)] lg:gap-8 lg:py-8">
        <aside className="self-start lg:sticky lg:top-24">
          <div className="mb-3 hidden px-3 text-xs font-bold uppercase tracking-[0.16em] text-slate-400 lg:block">Workspace</div>
          <nav className="flex gap-2 overflow-x-auto rounded-2xl border border-slate-100 bg-white p-2 shadow-card lg:flex-col lg:overflow-visible" aria-label="Admin sections">
            {tabs.map((t) => {
              const isActive = tab === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => selectTab(t.id)}
                  className={`relative flex items-center gap-3 whitespace-nowrap rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${isActive ? 'text-white' : 'text-slate-600 hover:bg-brand-light hover:text-brand'
                    }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="admin-sidebar-active"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-brand shadow-md shadow-brand/15"
                      aria-hidden="true"
                    />
                  )}
                  <t.icon size={17} className="relative z-10" />
                  <span className="relative z-10">{t.label}</span>
                </button>
              );
            })}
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
          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              {tab === 'overview' && <Overview onNavigate={selectTab} />}
              {tab === 'jobs' && <>
                {countryOptionsError && <p className="mb-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">{countryOptionsError}</p>}
                <ResourceManager table="jobs" title="Job vacancies" hint="Add, edit or remove vacancies. Untick “Active” to hide a job."
                  columns={['title', 'country_slug', 'industry', 'job_type', 'is_active']}
                  fields={[
                    { name: 'title', label: 'Job title', required: true },
                    { name: 'country_slug', label: 'Country', type: 'select', options: countryOptions, required: true },
                    { name: 'industry', label: 'Industry' }, { name: 'experience', label: 'Experience required (e.g. Fresher, 1-2 years)' },
                    { name: 'job_type', label: 'Employment type (Full-time, Contract…)' },
                    { name: 'description', label: 'Description', type: 'textarea' }, { name: 'requirements', label: 'Requirements', type: 'textarea' },
                    { name: 'is_active', label: 'Active (visible on site)', type: 'bool' }, { name: 'is_sample', label: 'Sample / placeholder', type: 'bool' },
                  ]} />
              </>}
              {tab === 'applications' && <Inbox table="applications" title="Candidate applications"
                fields={['job_title', 'country', 'full_name', 'email', 'phone', 'qualification', 'experience', 'resume_url', 'message']} />}
              {tab === 'enquiries' && <Inbox table="enquiries" title="All enquiries"
                fields={['source', 'country', 'job_role', 'job_title', 'full_name', 'email', 'phone', 'qualification', 'experience', 'resume_url', 'message']} />}
              {tab === 'internships' && <ResourceManager table="internships" title="Internship listings"
                columns={['title', 'field', 'location', 'duration', 'is_active']}
                fields={[
                  { name: 'title', label: 'Title', required: true }, { name: 'field', label: 'Field' }, { name: 'location', label: 'Location' },
                  { name: 'duration', label: 'Duration' }, { name: 'eligibility', label: 'Eligibility' },
                  { name: 'description', label: 'Description', type: 'textarea' }, { name: 'is_active', label: 'Active', type: 'bool' },
                ]} />}
              {tab === 'countries' && <ResourceManager table="countries" pk="slug" order="sort" ascending canDelete={false} title="Country information"
                hint="Manage country descriptions, taglines, and job categories."
                createDefaults={{ code: '', sort: 999, description: '', details: '', image_url: '' }}
                columns={['name', 'tagline', 'description', 'details', 'categories']}
                fields={[
                  { name: 'name', label: 'Name', required: true, slugFrom: true },
                  { name: 'tagline', label: 'Tagline' },
                  { name: 'description', label: 'Card description', type: 'textarea' },
                  { name: 'details', label: 'Placement page description', type: 'textarea' },
                  { name: 'categories', label: 'Job categories', type: 'list' },
                ]} />}
              {tab === 'testimonials' && <ResourceManager table="testimonials" title="Testimonials" hint="Only add genuine testimonials with the candidate’s consent."
                columns={['name', 'country', 'rating', 'is_sample', 'is_active']}
                fields={[
                  { name: 'name', label: 'Candidate name', required: true }, { name: 'country', label: 'Country' }, { name: 'photo_url', label: 'Photo URL' },
                  { name: 'rating', label: 'Rating (out of 5)' },
                  { name: 'quote', label: 'Testimonial', type: 'textarea', required: true },
                  { name: 'is_sample', label: 'Sample / placeholder', type: 'bool' }, { name: 'is_active', label: 'Active', type: 'bool' },
                ]} />}
              {tab === 'content' && <ResourceManager table="site_content" pk="key" order="key" ascending title="Homepage content"
                hint="Keys used: hero_title, hero_subtitle, trust_statement, cta_title, cta_text. Add a row with one of these keys to override the default."
                columns={['key', 'value']} canDelete
                fields={[{ name: 'key', label: 'Key', required: true, immutable: true }, { name: 'value', label: 'Value', type: 'textarea' }]} />}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </motion.div>
  );
}
