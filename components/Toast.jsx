'use client';
import { AnimatePresence, motion } from 'motion/react';
import { AlertCircle, CheckCircle2, X } from 'lucide-react';

export default function Toast({ message, type = 'success', onClose }) {
  const isError = type === 'error';
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.96 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          role={isError ? 'alert' : 'status'}
          className={`fixed bottom-5 left-4 right-4 z-[90] mx-auto flex max-w-md items-center gap-3 rounded-2xl border px-4 py-3.5 text-sm font-medium shadow-lift sm:left-auto sm:right-6 ${
            isError
              ? 'border-red-200 bg-red-50 text-red-800'
              : 'border-emerald-200 bg-white text-brand-dark'
          }`}
        >
          {isError ? (
            <AlertCircle size={18} className="shrink-0 text-red-600" />
          ) : (
            <CheckCircle2 size={18} className="shrink-0 text-emerald-600" />
          )}
          <span className="flex-1">{message}</span>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Dismiss notification"
              className="rounded-lg p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
            >
              <X size={16} />
            </button>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
