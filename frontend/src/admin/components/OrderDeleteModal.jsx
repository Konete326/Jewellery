import React from 'react';
import { X } from 'lucide-react';

export function OrderDeleteModal({ isOpen, onClose, onConfirm, order, loading }) {
  if (!isOpen || !order) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <button
        type="button"
        aria-label="Close dialog overlay"
        onClick={onClose}
        className="absolute inset-0 bg-black/60 cursor-default w-full h-full border-0 p-0 focus-visible:outline-none"
        tabIndex={-1}
      />
      <div className="relative w-full max-w-md rounded-xl border border-border bg-card p-6 shadow-xl">
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          disabled={loading}
          className="absolute top-4 right-4 text-muted-foreground hover:text-foreground cursor-pointer focus-visible:ring-2 focus-visible:ring-amber-500/50 focus-visible:outline-none rounded-md"
        >
          <X className="size-4" />
        </button>

        <div className="pb-3 mb-4 border-b border-border">
          <span className="text-[10px] font-mono uppercase tracking-widest text-rose-600 dark:text-rose-400 block mb-1">
            Permanent Action
          </span>
          <h3 className="font-serif text-lg font-semibold text-foreground">Remove Order</h3>
        </div>

        <p className="text-xs text-muted-foreground mb-2 leading-relaxed">
          Remove order <strong className="text-foreground font-mono font-medium">{order.orderNumber}</strong> placed by <strong className="text-foreground font-medium">{order.customer?.name}</strong>?
        </p>
        <p className="text-[11px] text-rose-600 dark:text-rose-400 font-mono mb-6">
          This action cannot be undone and removes item and payment history.
        </p>

        <div className="flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            className="px-4 py-2 text-xs font-medium rounded-md border border-border bg-background hover:bg-muted text-foreground transition-none cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={loading}
            className="px-4 py-2 text-xs font-medium rounded-md bg-rose-600 hover:bg-rose-700 text-white transition-none cursor-pointer disabled:opacity-50"
          >
            {loading ? 'Deleting...' : 'Delete Order'}
          </button>
        </div>
      </div>
    </div>
  );
}
