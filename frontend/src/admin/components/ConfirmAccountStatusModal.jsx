import React from 'react';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function ConfirmAccountStatusModal({
  isOpen,
  onClose,
  onConfirm,
  account = null,
  loading = false
}) {
  if (!isOpen || !account) return null;

  const isDeactivating = account.isActive;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <button
        type="button"
        aria-label="Close backdrop"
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
          className="absolute top-4 right-4 text-muted-foreground hover:text-foreground cursor-pointer focus-visible:outline-none rounded-md"
        >
          <X className="size-4" />
        </button>

        <div className="pb-3 mb-4 border-b border-border">
          <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground block mb-1">
            {account.bankName} · {account.accountType || 'Bank Account'}
          </span>
          <h3 className="font-serif text-lg font-semibold text-foreground tracking-tight">
            {isDeactivating ? 'Deactivate Account' : 'Activate Account'}
          </h3>
        </div>

        <p className="text-xs text-muted-foreground mb-6 leading-relaxed">
          {isDeactivating ? (
            <>
              Deactivate <strong className="text-foreground font-medium">{account.bankName} ({account.accountNumber || account.iban})</strong>? Clients will not see this account at checkout until reactivated.
            </>
          ) : (
            <>
              Activate <strong className="text-foreground font-medium">{account.bankName} ({account.accountNumber || account.iban})</strong>? Clients will see this receiving account for order payments.
            </>
          )}
        </p>

        <div className="flex items-center justify-end gap-2.5">
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            disabled={loading}
            className="h-9 px-4 text-xs font-mono cursor-pointer"
          >
            Cancel
          </Button>
          <Button
            type="button"
            onClick={onConfirm}
            disabled={loading}
            className="h-9 px-5 text-xs font-mono cursor-pointer bg-foreground text-background hover:bg-foreground/90"
          >
            {loading ? 'Updating...' : isDeactivating ? 'Deactivate Account' : 'Activate Account'}
          </Button>
        </div>
      </div>
    </div>
  );
}

