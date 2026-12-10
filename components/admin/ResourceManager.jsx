'use client';
import { useCallback, useEffect, useState } from 'react';
import { Pencil, Plus, Trash2, X } from 'lucide-react';

// Generic CRUD table. `fields`: [{ name, label, type: text|textarea|select|bool|list|url, options, required }]
export default function ResourceManager({ sb, table, pk = 'id', fields, columns, canCreate = true, canDelete = true, order = 'created_at', ascending = false, title, hint }) {
  const [rows, setRows] = useState([]);
  const [editing, setEditing] = useState(null); // null | {} (new) | row
  const [isNew, setIsNew] = useState(false);
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    let q = sb.from(table).select('*');
    if (order) q = q.order(order, { ascending });
    const { data, error } = await q;
    if (error) setMsg(error.message); else setRows(data);
  }, [sb, table, order, ascending]);
  useEffect(() => { load(); }, [load]);

  const toForm = (row) => Object.fromEntries(fields.map((f) => [f.name, f.type === 'list' ? (row[f.name] || []).join(', ') : f.type === 'bool' ? row[f.name] ?? true : row[f.name] ?? '']));
  const startNew = () => { setIsNew(true); setEditing(toForm({})); };
  const startEdit = (row) => { setIsNew(false); setEditing({ ...toForm(row), __pk: row[pk] }); };

  async function save(e) {
    e.preventDefault();
    setBusy(true); setMsg('');
    const { __pk, ...vals } = editing;
    const payload = Object.fromEntries(fields.map((f) => {
      let v = vals[f.name];
      if (f.type === 'list') v = String(v).split(',').map((s) => s.trim()).filter(Boolean);
      else if (v === '' ) v = null;
      return [f.name, v];
    }));
    const res = isNew ? await sb.from(table).insert(payload) : await sb.from(table).update(payload).eq(pk, __pk);
    setBusy(false);
    if (res.error) { setMsg(res.error.message); return; }
    setEditing(null); setMsg('Saved.'); load();
  }

  async function remove(row) {
    if (!confirm('Delete this item permanently?')) return;
    const { error } = await sb.from(table).delete().eq(pk, row[pk]);
    if (error) setMsg(error.message); else { setMsg('Deleted.'); load(); }
  }

  const show = (row, c) => {
    const v = row[c];
    if (typeof v === 'boolean') return v ? 'Yes' : 'No';
    if (Array.isArray(v)) return v.join(', ');
    if (c === 'created_at' && v) return new Date(v).toLocaleDateString();
    return v ?? '';
  };

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div><h2 className="text-2xl font-bold">{title}</h2>{hint && <p className="text-sm text-slate-500">{hint}</p>}</div>
        {canCreate && <button className="btn-primary !py-2.5" onClick={startNew}><Plus size={16} /> Add new</button>}
      </div>
      {msg && <p className="mb-3 rounded-lg bg-brand/10 px-4 py-2 text-sm text-brand-dark" role="status">{msg}</p>}

      {editing && (
        <form onSubmit={save} className="card mb-6 space-y-4 p-6">
          <div className="flex items-center justify-between"><h3 className="text-lg font-bold">{isNew ? 'Add new' : 'Edit'}</h3>
            <button type="button" onClick={() => setEditing(null)} aria-label="Close"><X size={20} /></button></div>
          <div className="grid gap-4 sm:grid-cols-2">
            {fields.map((f) => (
              <div key={f.name} className={f.type === 'textarea' ? 'sm:col-span-2' : ''}>
                {f.type === 'bool' ? (
                  <label className="flex items-center gap-2 pt-7 text-sm font-medium text-brand-dark">
                    <input type="checkbox" checked={!!editing[f.name]} onChange={(e) => setEditing({ ...editing, [f.name]: e.target.checked })} /> {f.label}
                  </label>
                ) : (
                  <>
                    <label className="label">{f.label}{f.required && ' *'}</label>
                    {f.type === 'textarea' ? (
                      <textarea className="input" rows={4} required={f.required} value={editing[f.name]} onChange={(e) => setEditing({ ...editing, [f.name]: e.target.value })} />
                    ) : f.type === 'select' ? (
                      <select className="input" required={f.required} value={editing[f.name]} onChange={(e) => setEditing({ ...editing, [f.name]: e.target.value })}>
                        <option value="">Select</option>{f.options.map((o) => <option key={o.value ?? o} value={o.value ?? o}>{o.label ?? o}</option>)}
                      </select>
                    ) : (
                      <input className="input" required={f.required} disabled={!isNew && f.immutable} value={editing[f.name]} onChange={(e) => setEditing({ ...editing, [f.name]: e.target.value })}
                        placeholder={f.type === 'list' ? 'Comma separated' : ''} />
                    )}
                  </>
                )}
              </div>
            ))}
          </div>
          <button className="btn-blue" disabled={busy}>{busy ? 'Saving…' : 'Save'}</button>
        </form>
      )}

      <div className="card overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-brand-light text-xs uppercase tracking-wide text-slate-500">
            <tr>{columns.map((c) => <th key={c} className="px-4 py-3">{c.replace(/_/g, ' ')}</th>)}<th className="px-4 py-3" /></tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r[pk]} className="border-t border-slate-100">
                {columns.map((c) => <td key={c} className="max-w-[220px] truncate px-4 py-3">{show(r, c)}</td>)}
                <td className="whitespace-nowrap px-4 py-3 text-right">
                  <button className="mr-2 text-brand hover:text-accent" onClick={() => startEdit(r)} aria-label="Edit"><Pencil size={16} /></button>
                  {canDelete && <button className="text-red-500 hover:text-red-700" onClick={() => remove(r)} aria-label="Delete"><Trash2 size={16} /></button>}
                </td>
              </tr>
            ))}
            {!rows.length && <tr><td colSpan={columns.length + 1} className="px-4 py-8 text-center text-slate-400">Nothing here yet.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
