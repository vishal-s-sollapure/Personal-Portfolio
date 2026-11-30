import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Info, X } from 'lucide-react';

export default function Toast({ toast, onDismiss }) {
  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className="fixed bottom-5 left-1/2 -translate-x-1/2 sm:left-auto sm:right-6 sm:translate-x-0 z-50 pointer-events-none px-4 w-full sm:w-auto max-w-md"
    >
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto flex items-start gap-3 rounded-xl bg-[#171419] border border-[#D97789]/45 px-4 py-3 shadow-2xl shadow-black/60"
            role="status"
          >
            {toast.variant === 'info' ? (
              <Info className="w-4 h-4 text-[#C88A73] shrink-0 mt-0.5" />
            ) : (
              <CheckCircle2 className="w-4 h-4 text-[#D97789] shrink-0 mt-0.5" />
            )}
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-[#F5F2F6]">{toast.title}</p>
              {toast.description && (
                <p className="text-xs text-[#A39BA8] mt-0.5 leading-relaxed">{toast.description}</p>
              )}
              {toast.action && (
                <a
                  href={toast.action.href}
                  className="inline-flex items-center gap-1 mt-1.5 text-xs font-medium text-[#D97789] hover:text-[#C88A73] underline underline-offset-2"
                >
                  {toast.action.label}
                </a>
              )}
            </div>
            <button
              type="button"
              onClick={onDismiss}
              aria-label="Dismiss notification"
              className="p-1 rounded-md text-[#A39BA8] hover:text-[#F5F2F6] hover:bg-[#2B242E]/50 transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
