'use client';
import { useCallback, useEffect, useState } from 'react';
import { Trash2 } from 'lucide-react';

const statuses = ['new', 'contacted', 'shortlisted', 'placed', 'closed'];

// Read-only view of visitor submissions (applications / enquiries) with status tracking.
export default function Inbox({ sb, table, title, fields }) {
  const [rows, setRows] = useState([]);
  const [open, setOpen] = useState(null);
  const [msg, setMsg] = useState('');

  const load = useCallback(async () => {
    const { data, error } = await sb.from(table).select('*').order('created_at', { ascending: false });
    if (error) setMsg(error.message); else setRows(data);
  }, [sb, table]);
  useEffect(() => { load(); }, [load]);

  const setStatus = async (id, status) => { await sb.from(table).update({ status }).eq('id', id); load(); };
  const remove = async (id) => { if (confirm('Delete permanently?')) { await sb.from(table).delete().eq('id', id); load(); } };

  return (
    <div>
      <h2 className="mb-4 text-2xl font-bold">{title} <span className="text-base font-normal text-slate-400">({rows.length})</span></h2>
      {msg && <p className="mb-3 rounded-lg bg-red-50 px-4 py-2 text-sm text-red-700">{msg}</p>}
      <div className="space-y-3">
        {rows.map((r) => (
          <div key={r.id} className="card p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button className="text-left" onClick={() => setOpen(open === r.id ? null : r.id)}>
                <p className="font-semibold text-brand-dark">{r.full_name} <span className="font-normal text-slate-400">· {new Date(r.created_at).toLocaleString()}</span></p>
                <p className="text-sm text-slate-500">{r.email} · {r.phone}{r.job_title ? ` · ${r.job_title}` : ''}</p>
              </button>
              <div className="flex items-center gap-3">
                <select className="input !w-auto !py-1.5" value={r.status || 'new'} onChange={(e) => setStatus(r.id, e.target.value)} aria-label="Status">
                  {statuses.map((s) => <option key={s}>{s}</option>)}
                </select>
                <button className="text-red-500" onClick={() => remove(r.id)} aria-label="Delete"><Trash2 size={16} /></button>
              </div>
            </div>
            {open === r.id && (
              <dl className="mt-4 grid gap-x-6 gap-y-2 border-t border-slate-100 pt-4 text-sm sm:grid-cols-2">
                {fields.map((f) => r[f] && (
                  <div key={f}><dt className="text-xs font-semibold uppercase text-slate-400">{f.replace(/_/g, ' ')}</dt>
                    <dd className="break-words text-slate-700">{/^https?:\/\//.test(r[f]) ? <a className="text-brand underline" href={r[f]} target="_blank" rel="noopener noreferrer">{r[f]}</a> : r[f]}</dd></div>
                ))}
              </dl>
            )}
          </div>
        ))}
        {!rows.length && <p className="card p-8 text-center text-slate-400">No submissions yet.</p>}
      </div>
    </div>
  );
}
