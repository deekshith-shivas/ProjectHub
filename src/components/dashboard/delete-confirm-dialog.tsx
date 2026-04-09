"use client";

import { motion, AnimatePresence } from "framer-motion";
import { AlertTriangle, X } from "lucide-react";

/* ─── Props ─── */
interface DeleteConfirmDialogProps {
  isOpen: boolean;
  onConfirm: () => void;
  onCancel: () => void;
  title?: string;
  description?: string;
}

/* ─── Delete Confirmation Dialog ─── */
export function DeleteConfirmDialog({
  isOpen,
  onConfirm,
  onCancel,
  title = "Delete Project?",
  description = "This action cannot be undone. This will permanently delete the project and all associated data including likes, bookmarks, and comments.",
}: DeleteConfirmDialogProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            onClick={onCancel}
          />

          {/* Dialog */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div
              className="relative w-full max-w-md glass-strong rounded-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Glow behind dialog */}
              <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-red-500/[0.06] blur-3xl pointer-events-none" />
              <div className="absolute -bottom-20 -left-20 w-40 h-40 rounded-full bg-red-500/[0.04] blur-3xl pointer-events-none" />

              <div className="relative p-6">
                {/* Close button */}
                <button
                  onClick={onCancel}
                  className="absolute top-4 right-4 flex items-center justify-center w-8 h-8 rounded-lg text-white/30 hover:text-white/60 hover:bg-white/[0.04] transition-all duration-200"
                  aria-label="Close"
                >
                  <X className="w-4 h-4" />
                </button>

                {/* Icon */}
                <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-red-500/10 border border-red-500/20 mb-5">
                  <AlertTriangle className="w-7 h-7 text-red-400" />
                </div>

                {/* Title */}
                <h3 className="text-lg font-semibold text-white/90 mb-2">
                  {title}
                </h3>

                {/* Description */}
                <p className="text-sm text-white/40 leading-relaxed mb-6">
                  {description}
                </p>

                {/* Actions */}
                <div className="flex items-center gap-3 justify-end">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={onCancel}
                    className="px-4 py-2.5 rounded-xl text-sm font-medium text-white/50 hover:text-white/70 hover:bg-white/[0.04] border border-white/[0.06] hover:border-white/[0.1] transition-all duration-200"
                  >
                    Cancel
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={onConfirm}
                    className="px-4 py-2.5 rounded-xl text-sm font-medium text-white bg-gradient-to-r from-red-600 to-red-500 shadow-lg shadow-red-500/20 hover:shadow-red-500/30 hover:from-red-500 hover:to-red-400 transition-all duration-200"
                  >
                    Delete
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
