'use client';
import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Loader2, Pencil, Plus, Trash2, X } from 'lucide-react';
import { adminRequest } from './request';
import ConfirmModal from './ConfirmModal';
import Toast from '../Toast';

function AnimatedCheckbox({ checked, onChange, label }) {
  return (
    <label className="group flex cursor-pointer items-center gap-2.5 pt-7 text-sm font-medium text-brand-dark select-none">
      <input
        type="checkbox"
        className="sr-only"
        checked={checked}
        onChange={onChange}
      />
      <span
        className={`flex h-5 w-5 items-center justify-center rounded-md border transition-all duration-200 ${
          checked
            ? 'border-brand bg-brand text-white shadow-sm shadow-brand/25'
            : 'border-slate-300 bg-white group-hover:border-brand/50'
        }`}
      >
        <AnimatePresence initial={false}>
          {checked && (
            <motion.span
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            >
              <Check size={13} strokeWidth={3} />
            </motion.span>
          )}
        </AnimatePresence>
      </span>
      <span>{label}</span>
    </label>
  );
}

// Generic CRUD table. `fields`: [{ name, label, type: text|textarea|select|bool|list|url|image, options, required }]
export default function ResourceManager({ table, pk = 'id', fields, columns, canCreate = true, canDelete = true, order = 'created_at', ascending = false, title, hint, createDefaults }) {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null); // null | {} (new) | row
  const [isNew, setIsNew] = useState(false);
  const [msg, setMsg] = useState('');
  const [toast, setToast] = useState({ message: '', type: 'success' });
  const [busy, setBusy] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const load = useCallback(async () => {
    try {
      const { data } = await adminRequest(table);
      const sorted = order
        ? data.sort((a, b) => {
          const direction = ascending ? 1 : -1;
          const left = a[order];
          const right = b[order];
          const leftNumber = Number(left);
          const rightNumber = Number(right);
          if (left !== '' && left !== null && right !== '' && right !== null
            && Number.isFinite(leftNumber) && Number.isFinite(rightNumber)) {
            return (leftNumber - rightNumber) * direction;
          }
          return String(left ?? '').localeCompare(String(right ?? '')) * direction;
        })
        : data;
      setRows(sorted);
      setMsg('');
      return true;
    } catch (error) {
      setMsg(error.message);
      return false;
    } finally {
      setLoading(false);
    }
  }, [table, order, ascending]);

  useEffect(() => {
    setLoading(true);
    load();
  }, [load]);

  useEffect(() => {
    if (!toast.message) return undefined;
    const t = window.setTimeout(() => setToast({ message: '', type: 'success' }), 3800);
    return () => window.clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    if (!editing || isNew) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape' && !busy && !uploading) setEditing(null);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [editing, isNew, busy, uploading]);

  const toForm = (row) => Object.fromEntries(fields.map((f) => [f.name, f.type === 'list' ? (row[f.name] || []).join(', ') : f.type === 'bool' ? row[f.name] ?? true : row[f.name] ?? '']));
  const startNew = () => {
    if (isNew && editing) {
      setEditing(null);
      return;
    }
    setIsNew(true);
    setEditing(toForm({}));
  };
  const startEdit = (row) => { setIsNew(false); setEditing({ ...toForm(row), __pk: row[pk] }); };

  async function uploadImage(fieldName, file) {
    if (!file) return;
    setUploading(true); setMsg('');
    const formData = new FormData();
    formData.append('file', file);
    try {
      const response = await fetch('/api/admin/upload', { method: 'POST', body: formData });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || 'Unable to upload image.');
      setEditing((current) => ({ ...current, [fieldName]: result.url }));
      setToast({ message: 'Image uploaded successfully.', type: 'success' });
    } catch (error) {
      setMsg(error.message);
      setToast({ message: error.message || 'Unable to upload image.', type: 'error' });
    } finally {
      setUploading(false);
    }
  }

  async function save(e) {
    e.preventDefault();
    setBusy(true); setMsg('');
    const { __pk, ...vals } = editing;
    const payload = Object.fromEntries(fields.map((f) => {
      let v = vals[f.name];
      if (f.type === 'list') v = String(v).split(',').map((s) => s.trim()).filter(Boolean);
      else if (v === '') v = null;
      return [f.name, v];
    }));
    if (isNew && table === 'countries') {
      const slugField = fields.find((f) => f.slugFrom);
      const countryName = slugField ? vals[slugField.name] : payload.name;
      payload.slug = String(countryName || '')
        .trim()
        .toLowerCase()
        .normalize('NFKD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
      Object.entries(createDefaults || {}).forEach(([key, value]) => {
        if (!(key in payload)) payload[key] = value;
      });
    }
    try {
      await adminRequest(table, isNew ? 'POST' : 'PUT', payload, isNew ? undefined : __pk);
      setEditing(null);
      if (await load()) {
        setToast({ message: isNew ? 'Item created successfully.' : 'Changes saved.', type: 'success' });
      }
    } catch (error) {
      setMsg(error.message);
      setToast({ message: error.message || 'Unable to save changes.', type: 'error' });
    }
    finally { setBusy(false); }
  }

  async function confirmDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await adminRequest(table, 'DELETE', undefined, deleteTarget[pk]);
      setDeleteTarget(null);
      if (await load()) {
        setToast({ message: 'Item deleted.', type: 'success' });
      }
    } catch (error) {
      setMsg(error.message);
      setToast({ message: error.message || 'Unable to delete item.', type: 'error' });
    } finally {
      setDeleting(false);
    }
  }

  const show = (row, c) => {
    const v = row[c];
    if (typeof v === 'boolean') return v ? 'Yes' : 'No';
    if (Array.isArray(v)) return v.join(', ');
    if (c === 'created_at' && v) return new Date(v).toLocaleDateString();
    return v ?? '';
  };

  const renderFormFields = () => (
    <div className="grid gap-4 sm:grid-cols-2">
      {fields.map((f) => (
        <div key={f.name} className={f.type === 'textarea' ? 'sm:col-span-2' : ''}>
          {f.type === 'bool' ? (
            <AnimatedCheckbox
              checked={!!editing[f.name]}
              onChange={(e) => setEditing({ ...editing, [f.name]: e.target.checked })}
              label={f.label}
            />
          ) : (
            <>
              <label className="label">{f.label}{f.required && ' *'}</label>
              {f.type === 'image' ? (
                <div className="space-y-3">
                  <input
                    type="file"
                    className="input"
                    accept="image/jpeg,image/png,image/webp"
                    disabled={busy || uploading}
                    onChange={(e) => {
                      uploadImage(f.name, e.target.files?.[0]);
                      e.target.value = '';
                    }}
                  />
                  {editing[f.name] && <img src={editing[f.name]} alt="Uploaded photo preview" className="h-20 w-20 rounded-full object-cover" />}
                  {uploading && <p className="text-sm text-slate-500">Uploading image…</p>}
                </div>
              ) : f.type === 'textarea' ? (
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
  );

  return (
    <div>
      <Toast message={toast.message} type={toast.type} onClose={() => setToast({ message: '', type: 'success' })} />
      <ConfirmModal
        open={!!deleteTarget}
        title="Delete this item?"
        description={`Are you sure you want to permanently delete "${deleteTarget?.title || deleteTarget?.name || deleteTarget?.key || 'this record'}"?`}
        busy={deleting}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />

      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div><h2 className="text-2xl font-bold">{title}</h2>{hint && <p className="text-sm text-slate-500">{hint}</p>}</div>
        {canCreate && (
          <button className="btn-primary !py-2.5" onClick={startNew}>
            <Plus size={16} className={`transition-transform duration-200 ${isNew && editing ? 'rotate-45' : ''}`} />
            {isNew && editing ? 'Close form' : 'Add new'}
          </button>
        )}
      </div>

      <AnimatePresence>
        {msg && (
          <motion.p
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="mb-3 rounded-lg bg-brand/10 px-4 py-2 text-sm text-brand-dark"
            role="status"
          >
            {msg}
          </motion.p>
        )}
      </AnimatePresence>

      {/* Slide-down Add New form */}
      <AnimatePresence initial={false}>
        {editing && isNew && (
          <motion.div
            initial={{ opacity: 0, height: 0, y: -10 }}
            animate={{ opacity: 1, height: 'auto', y: 0 }}
            exit={{ opacity: 0, height: 0, y: -10 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <form onSubmit={save} className="card mb-6 space-y-4 p-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold">Add new</h3>
                <button type="button" disabled={uploading} onClick={() => setEditing(null)} aria-label="Close" className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"><X size={20} /></button>
              </div>
              {renderFormFields()}
              <div className="flex items-center gap-3 pt-1">
                <button className="btn-blue" disabled={busy || uploading}>
                  {(busy || uploading) && <Loader2 size={16} className="animate-spin" />}
                  {uploading ? 'Uploading…' : busy ? 'Saving…' : 'Save'}
                </button>
                <button type="button" disabled={uploading} onClick={() => setEditing(null)} className="btn-outline-dark">Cancel</button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scale & Fade Edit Modal */}
      <AnimatePresence>
        {editing && !isNew && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[75] flex items-center justify-center overflow-y-auto bg-brand-dark/45 p-4 backdrop-blur-sm"
            onClick={() => !busy && !uploading && setEditing(null)}
          >
            <motion.form
              role="dialog"
              aria-modal="true"
              aria-label="Edit item"
              initial={{ opacity: 0, scale: 0.94, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              onSubmit={save}
              className="card my-auto max-h-[90vh] w-full max-w-2xl space-y-4 overflow-y-auto p-6 sm:p-7"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h3 className="text-lg font-bold">Edit</h3>
                <button type="button" onClick={() => !busy && !uploading && setEditing(null)} aria-label="Close" className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"><X size={20} /></button>
              </div>
              {renderFormFields()}
              <div className="flex items-center justify-end gap-3 border-t border-slate-100 pt-4">
                <button type="button" disabled={busy || uploading} onClick={() => setEditing(null)} className="btn-outline-dark">Cancel</button>
                <button className="btn-blue" disabled={busy || uploading}>
                  {(busy || uploading) && <Loader2 size={16} className="animate-spin" />}
                  {uploading ? 'Uploading…' : busy ? 'Saving…' : 'Save changes'}
                </button>
              </div>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="card overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-brand-light text-xs uppercase tracking-wide text-slate-500">
            <tr>{columns.map((c) => <th key={c} className="px-4 py-3">{c.replace(/_/g, ' ')}</th>)}<th className="px-4 py-3" /></tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={columns.length + 1} className="px-4 py-10 text-center text-slate-400">
                  <span className="inline-flex items-center gap-2"><Loader2 size={17} className="animate-spin text-brand" /> Loading {title.toLowerCase()}…</span>
                </td>
              </tr>
            ) : rows.map((r) => (
              <tr key={r[pk]} className="border-t border-slate-100 transition-colors duration-150 hover:bg-brand-light/70">
                {columns.map((c) => <td key={c} className="max-w-[220px] truncate px-4 py-3">{show(r, c)}</td>)}
                <td className="whitespace-nowrap px-4 py-3 text-right">
                  <button className="mr-2 rounded-lg p-1.5 text-brand transition-colors hover:bg-brand/10 hover:text-accent" onClick={() => startEdit(r)} aria-label="Edit"><Pencil size={16} /></button>
                  {canDelete && <button className="rounded-lg p-1.5 text-red-500 transition-colors hover:bg-red-50 hover:text-red-700" onClick={() => setDeleteTarget(r)} aria-label="Delete"><Trash2 size={16} /></button>}
                </td>
              </tr>
            ))}
            {!loading && !rows.length && <tr><td colSpan={columns.length + 1} className="px-4 py-8 text-center text-slate-400">Nothing here yet.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
