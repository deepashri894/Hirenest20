'use client';
import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown, Loader2, Mail, Phone, RefreshCw, Search, Save, Trash2 } from 'lucide-react';
import { adminRequest } from './request';
import ConfirmModal from './ConfirmModal';
import Toast from '../Toast';

const enquiryStatuses = ['New', 'Contacted', 'In Progress', 'Resolved'];
const applicationStatuses = ['new', 'contacted', 'shortlisted', 'placed', 'closed', 'New', 'Contacted', 'In Progress', 'Resolved'];

export default function Inbox({ table, title, fields }) {
  const statuses = table === 'enquiries' ? enquiryStatuses : applicationStatuses;
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(null);
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All statuses');
  const [notes, setNotes] = useState({});
  const [savingNote, setSavingNote] = useState(null);
  const [msg, setMsg] = useState('');
  const [toast, setToast] = useState({ message: '', type: 'success' });
  const [deleteId, setDeleteId] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const load = useCallback(async () => {
    try {
      const results = table === 'enquiries'
        ? await Promise.all([adminRequest('enquiries'), adminRequest('applications')])
        : [await adminRequest(table)];
      const data = table === 'enquiries'
        ? [
          ...results[0].data.map((row) => ({ ...row, _table: 'enquiries' })),
          ...results[1].data.map((row) => ({ ...row, _table: 'applications' })),
        ]
        : results[0].data.map((row) => ({ ...row, _table: table }));
      setRows(data.sort((a, b) => new Date(b.created_at) - new Date(a.created_at)));
      setMsg('');
    } catch (error) { setMsg(error.message); }
    finally { setLoading(false); }
  }, [table]);

  useEffect(() => {
    setLoading(true);
    load();
  }, [load]);

  useEffect(() => {
    const interval = window.setInterval(load, 30000);
    return () => window.clearInterval(interval);
  }, [load]);

  useEffect(() => {
    if (!toast.message) return undefined;
    const t = window.setTimeout(() => setToast({ message: '', type: 'success' }), 3800);
    return () => window.clearTimeout(t);
  }, [toast]);

  const setStatus = async (id, status) => {
    const row = rows.find((item) => item.id === id);
    if (!row) return;
    try {
      await adminRequest(row._table, 'PUT', { status }, id);
      await load();
      setToast({ message: `Status updated to "${status}".`, type: 'success' });
    }
    catch (error) {
      setMsg(error.message);
      setToast({ message: error.message || 'Unable to update status.', type: 'error' });
    }
  };

  const confirmDelete = async () => {
    if (!deleteId) return;
    setDeleting(true);
    try {
      const row = rows.find((item) => item.id === deleteId);
      if (!row) throw new Error('Submission not found.');
      await adminRequest(row._table, 'DELETE', undefined, deleteId);
      setDeleteId(null);
      await load();
      setToast({ message: 'Submission deleted.', type: 'success' });
    } catch (error) {
      setMsg(error.message);
      setToast({ message: error.message || 'Unable to delete submission.', type: 'error' });
    } finally {
      setDeleting(false);
    }
  };

  const saveNotes = async (row) => {
    setSavingNote(row.id);
    try {
      await adminRequest(row._table, 'PUT', { internal_notes: notes[row.id] ?? row.internal_notes ?? '' }, row.id);
      await load();
      setToast({ message: 'Internal notes saved.', type: 'success' });
    } catch (error) {
      setMsg(error.message);
      setToast({ message: error.message || 'Unable to save notes.', type: 'error' });
    } finally {
      setSavingNote(null);
    }
  };

  const displayStatus = (row) => {
    if (table !== 'enquiries') return applicationStatuses.includes(row.status) ? row.status : (row.status || 'new');
    return enquiryStatuses.includes(row.status) ? row.status : ({
      new: 'New', contacted: 'Contacted', shortlisted: 'In Progress', placed: 'Resolved', closed: 'Resolved',
    }[String(row.status || '').toLowerCase()] || 'New');
  };

  const visibleRows = rows.filter((row) => {
    const matchesStatus = statusFilter === 'All statuses' || displayStatus(row) === statusFilter;
    const searchable = [row.full_name, row.email, row.phone, row.country, row.job_role, row.job_title, row.source, row.message]
      .filter(Boolean).join(' ').toLowerCase();
    return matchesStatus && searchable.includes(query.trim().toLowerCase());
  });

  return (
    <div>
      <Toast message={toast.message} type={toast.type} onClose={() => setToast({ message: '', type: 'success' })} />
      <ConfirmModal
        open={!!deleteId}
        title="Delete submission permanently?"
        description="This candidate record will be permanently removed from the inbox."
        busy={deleting}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteId(null)}
      />

      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-2xl font-bold">{title} <span className="text-base font-normal text-slate-400">({visibleRows.length}{visibleRows.length !== rows.length ? ` / ${rows.length}` : ''})</span></h2>
        <button type="button" onClick={() => load()} className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-600 hover:border-brand/30 hover:text-brand">
          <RefreshCw size={15} /> Refresh
        </button>
      </div>
      {msg && <p className="mb-3 rounded-lg bg-red-50 px-4 py-2 text-sm text-red-700">{msg}</p>}

      {loading ? (
        <div className="card flex items-center justify-center gap-2 p-10 text-sm text-slate-400">
          <Loader2 size={18} className="animate-spin text-brand" /> Loading {title.toLowerCase()}…
        </div>
      ) : (
        <>
          <div className="mb-4 grid gap-3 sm:grid-cols-[minmax(0,1fr)_190px]">
            <label className="relative block">
              <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input className="input !pl-9" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search name, email, phone, role..." aria-label="Search enquiries" />
            </label>
            <select className="input" value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} aria-label="Filter by status">
              <option>All statuses</option>{statuses.map((status) => <option key={status}>{status}</option>)}
            </select>
          </div>
          <div className="space-y-3">
          {visibleRows.map((r) => {
            const isOpen = open === r.id;
            const currentStatus = displayStatus(r);
            return (
              <div key={`${r._table}-${r.id}`} className="card p-5 transition-all duration-200 hover:border-brand/15 hover:shadow-lift">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <button className="group flex min-w-0 flex-1 items-center gap-3 text-left" onClick={() => setOpen(isOpen ? null : r.id)} aria-expanded={isOpen}>
                    <ChevronDown size={16} className={`shrink-0 text-slate-400 transition-transform duration-200 group-hover:text-brand ${isOpen ? 'rotate-180 text-brand' : ''}`} />
                    <div className="min-w-0">
                      <p className="font-semibold text-brand-dark">{r.full_name} <span className="font-normal text-slate-400">· {new Date(r.created_at).toLocaleString()}</span></p>
                      <p className="text-sm text-slate-500">{r.email} · {r.phone}{r.job_title ? ` · ${r.job_title}` : ''}</p>
                    </div>
                  </button>
                  <div className="flex items-center gap-3">
                    <select className="input !w-auto !py-1.5" value={currentStatus} onChange={(e) => setStatus(r.id, e.target.value)} aria-label="Status">
                      {statuses.map((s) => <option key={s}>{s}</option>)}
                    </select>
                    <button className="rounded-lg p-1.5 text-red-500 transition-colors hover:bg-red-50 hover:text-red-700" onClick={() => setDeleteId(r.id)} aria-label="Delete"><Trash2 size={16} /></button>
                  </div>
                </div>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      className="mt-4 overflow-hidden border-t border-slate-100 pt-4 text-sm"
                    >
                      <dl className="grid gap-x-6 gap-y-2 sm:grid-cols-2">
                        {fields.map((f) => {
                          const value = r[f] || (f === 'job_role' ? r.job_title : '');
                          return value ? (
                            <div key={f}><dt className="text-xs font-semibold uppercase text-slate-400">{f.replace(/_/g, ' ')}</dt>
                              <dd className="break-words text-slate-700">{/^https?:\/\//.test(value) ? <a className="text-brand underline" href={value} target="_blank" rel="noopener noreferrer">{value}</a> : value}</dd></div>
                          ) : null;
                        })}
                      </dl>
                      <div className="mt-4 flex flex-wrap gap-3">
                        {r.phone && <a className="inline-flex items-center gap-2 rounded-lg bg-brand/5 px-3 py-2 text-sm font-semibold text-brand hover:bg-brand/10" href={`tel:${String(r.phone).replace(/[^\d+]/g, '')}`}><Phone size={15} /> Call candidate</a>}
                        {r.email && <a className="inline-flex items-center gap-2 rounded-lg bg-brand/5 px-3 py-2 text-sm font-semibold text-brand hover:bg-brand/10" href={`mailto:${r.email}`}><Mail size={15} /> Email candidate</a>}
                      </div>
                      <div className="mt-4 border-t border-slate-100 pt-4">
                        <label className="label" htmlFor={`notes-${r._table}-${r.id}`}>Internal notes</label>
                        <textarea id={`notes-${r._table}-${r.id}`} className="input" rows={3} value={notes[r.id] ?? r.internal_notes ?? ''} onChange={(event) => setNotes((current) => ({ ...current, [r.id]: event.target.value }))} placeholder="Notes visible only to admins" />
                        <button type="button" className="btn-blue mt-2" disabled={savingNote === r.id} onClick={() => saveNotes(r)}>
                          {savingNote === r.id ? <Loader2 size={15} className="animate-spin" /> : <Save size={15} />} Save notes
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
          {!visibleRows.length && <p className="card p-8 text-center text-slate-400">{rows.length ? 'No enquiries match your search or status filter.' : 'No submissions yet.'}</p>}
          </div>
        </>
      )}
    </div>
  );
}
