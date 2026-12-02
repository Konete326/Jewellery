import React from 'react';
import { X } from 'lucide-react';
import { LumaSpin } from '@/components/ui/luma-spin';

export function ConfirmStatusModal({ isOpen, onClose, onConfirm, user, loading }) {
  if (!isOpen || !user) return null;

  const isCurrentlyActive = user.isActive !== false;
  const targetAction = isCurrentlyActive ? 'Deactivate' : 'Activate';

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
            Account Status
          </span>
          <h3 className="font-serif text-lg font-semibold text-foreground">
            {targetAction} Client Account
          </h3>
          <p className="text-xs text-muted-foreground mt-0.5">
            {isCurrentlyActive ? 'Suspend client portal access' : 'Restore client portal access'}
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
          <div className="min-w-0">
            <p className="text-xs font-semibold text-foreground truncate">{user.name}</p>
            <p className="text-[11px] text-muted-foreground truncate font-mono">{user.email}</p>
          </div>
        </div>

        <p className="text-xs text-muted-foreground mb-6 leading-relaxed">
          {isCurrentlyActive ? (
            <>
              Deactivate <strong className="text-foreground">{user.name}</strong>? They will not be able to sign in, while their past records remain preserved.
            </>
          ) : (
            <>
              Activate <strong className="text-foreground">{user.name}</strong>? They will regain sign-in access immediately.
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
              isCurrentlyActive
                ? 'bg-amber-600 hover:bg-amber-700 text-white'
                : 'bg-foreground hover:bg-foreground/90 text-background'
            }`}
          >
            {loading && <LumaSpin variant="white" size={14} />}
            <span>{isCurrentlyActive ? 'Deactivate Account' : 'Activate Account'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
