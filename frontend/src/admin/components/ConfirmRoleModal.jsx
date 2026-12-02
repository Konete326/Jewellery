import React from 'react';
import { X } from 'lucide-react';
import { LumaSpin } from '@/components/ui/luma-spin';

export function ConfirmRoleModal({ isOpen, onClose, onConfirm, user, loading }) {
  if (!isOpen || !user) return null;

  const isCurrentAdmin = user.role === 'admin';
  const targetRole = isCurrentAdmin ? 'customer' : 'admin';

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
          className="absolute top-4 right-4 text-muted-foreground hover:text-foreground cursor-pointer focus-visible:ring-2 focus-visible:ring-foreground/20 focus-visible:outline-none rounded-md"
        >
          <X className="size-4" />
        </button>

        <div className="pb-3 mb-4 border-b border-border">
          <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground block mb-1">
            Access Control
          </span>
          <h3 className="font-serif text-lg font-semibold text-foreground">
            {isCurrentAdmin ? 'Revoke Administrator Access' : 'Promote to Administrator'}
          </h3>
          <p className="text-xs text-muted-foreground mt-0.5">
            Update role for {user.name}
          </p>
        </div>

        <div className="p-3 rounded-lg bg-muted/30 border border-border mb-4 flex items-center gap-3">
          {user.avatar ? (
            <img
              src={user.avatar}
              alt={user.name}
              referrerPolicy="no-referrer"
              className="size-9 rounded-full object-cover shrink-0 border border-border"
            />
          ) : (
            <div className="size-9 rounded-full bg-muted text-foreground border border-border font-semibold flex items-center justify-center text-xs shrink-0">
              {(user.name || user.email || 'U').charAt(0).toUpperCase()}
            </div>
          )}
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold text-foreground truncate">{user.name}</p>
            <p className="text-[11px] text-muted-foreground truncate font-mono">{user.email}</p>
          </div>
          <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded border border-border bg-background shrink-0">
            {user.role} → {targetRole}
          </span>
        </div>

        <p className="text-xs text-muted-foreground mb-6 leading-relaxed">
          {isCurrentAdmin ? (
            <>
              Demote <strong className="text-foreground">{user.name}</strong> to customer? They will immediately lose access to the admin panel.
            </>
          ) : (
            <>
              Promote <strong className="text-foreground">{user.name}</strong> to administrator? They will gain full access to orders, inquiries, and catalog management.
            </>
          )}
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
            className={`px-4 py-2 text-xs font-medium rounded-md transition-none cursor-pointer flex items-center gap-2 disabled:opacity-50 ${
              isCurrentAdmin
                ? 'bg-amber-600 hover:bg-amber-700 text-white'
                : 'bg-foreground hover:bg-foreground/90 text-background'
            }`}
          >
            {loading && <LumaSpin variant="white" size={14} />}
            <span>{isCurrentAdmin ? 'Demote to Customer' : 'Confirm Admin Access'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
