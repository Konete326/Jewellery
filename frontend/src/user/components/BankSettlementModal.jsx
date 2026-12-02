import React, { useState, useEffect } from 'react';
import { X, Landmark, Copy, Check, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { BankBadge } from '@/components/bank-badge';
import { fetchActivePaymentAccounts } from '@/api/paymentAccountsApi';
import { openWhatsAppChat } from '@/utils/whatsapp';
import { toast } from 'sonner';

export function BankSettlementModal({ isOpen, onClose }) {
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [copiedField, setCopiedField] = useState(null);

  useEffect(() => {
    if (!isOpen) return;
    let isMounted = true;
    setLoading(true);

    fetchActivePaymentAccounts()
      .then((res) => {
        if (isMounted && res?.data) {
          setAccounts(Array.isArray(res.data) ? res.data : []);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleCopy = (text, key, label = 'Account Number') => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopiedField(key);
    toast.success(`${label} copied to clipboard`);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleWhatsAppReceipt = (account = null) => {
    const bankDetails = account ? ` to ${account.bankName} (${account.accountType || 'Account'})` : '';
    const message = `Hello Khalil & Sons Jewellers,\n\nI have completed an online bank transfer${bankDetails} for my jewellery bespoke order / advance.\n\nPlease find the payment screenshot / transfer receipt attached.\n\nBeneficiary: Khalil & Sons Jewellers\nDate: ${new Date().toLocaleDateString('en-GB')}`;
    openWhatsAppChat(message);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <button
        type="button"
        aria-label="Close dialog backdrop"
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-xs cursor-default w-full h-full border-0 p-0 focus-visible:outline-none"
        tabIndex={-1}
      />
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-xl border border-border bg-card p-6 sm:p-8 shadow-lg animate-in fade-in zoom-in-95 duration-150">
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="absolute top-5 right-5 text-muted-foreground hover:text-foreground cursor-pointer focus-visible:ring-2 focus-visible:ring-amber-500/50 focus-visible:outline-none rounded-md"
        >
          <X className="size-4" />
        </button>

        <div className="flex items-start gap-3 mb-6 pb-4 border-b border-border/70">
          <Landmark className="size-5 text-amber-800 dark:text-amber-400 shrink-0 mt-0.5" />
          <div>
            <h3 className="font-serif text-lg sm:text-xl font-semibold text-foreground tracking-tight">
              Bank Accounts &amp; Settlement
            </h3>
            <p className="text-xs text-muted-foreground font-light">
              Verified accounts for custom bridal jewellery orders and gold advances
            </p>
          </div>
        </div>

        {loading ? (
          <div className="py-12 text-center text-xs font-mono text-muted-foreground">
            Loading verified accounts...
          </div>
        ) : accounts.length === 0 ? (
          <div className="py-10 text-center space-y-2">
            <span className="inline-block text-[10px] font-mono uppercase tracking-[0.22em] text-amber-800 border-b border-amber-600/40 pb-1">
              AU · 916.6
            </span>
            <p className="text-xs font-mono text-muted-foreground">
              Direct accounts available via WhatsApp.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {accounts.map((acc) => (
              <div
                key={acc._id || acc.id}
                className="p-5 rounded-lg border border-border bg-background"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-serif font-medium text-base text-foreground">
                      {acc.bankName}
                    </span>
                    <BankBadge name={acc.bankName} type={acc.accountType} />
                    <span className="text-[10px] font-mono uppercase text-muted-foreground">
                      ({acc.accountType || 'Bank Account'})
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    {acc.isInstantSettlement && (
                      <span className="inline-flex items-center px-2 py-0.5 rounded-sm text-[10px] font-mono font-medium bg-emerald-500/10 text-emerald-800 dark:text-emerald-400 border border-emerald-500/20 uppercase tracking-wider">
                        Instant
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => handleWhatsAppReceipt(acc)}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-mono text-muted-foreground hover:text-foreground hover:bg-muted/80 transition-colors cursor-pointer border border-border/60"
                      title="Send receipt for this specific account"
                    >
                      <MessageCircle className="size-2.5" />
                      <span>Verify on WhatsApp</span>
                    </button>
                  </div>
                </div>

                <div className="text-xs text-muted-foreground mb-3 font-light">
                  Beneficiary: <strong className="text-foreground font-medium">{acc.accountTitle}</strong>
                </div>

                <div className={`grid ${acc.accountNumber && acc.iban ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'} gap-2 text-xs`}>
                  {acc.accountNumber ? (
                    <div className="p-2.5 rounded-xl bg-muted/40 border border-border/60 flex items-center justify-between">
                      <div className="min-w-0">
                        <span className="text-[9px] font-mono uppercase text-muted-foreground block">
                          {acc.accountType === 'Raast ID'
                            ? 'Raast ID'
                            : acc.accountType === 'Digital Wallet'
                            ? 'Wallet Number'
                            : 'Account Number'}
                        </span>
                        <span className="font-mono text-xs font-semibold text-foreground break-all block">
                          {acc.accountNumber}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          handleCopy(
                            acc.accountNumber,
                            `acc-${acc._id}`,
                            `${acc.bankName} ${
                              acc.accountType === 'Raast ID'
                                ? 'Raast ID'
                                : acc.accountType === 'Digital Wallet'
                                ? 'Wallet Number'
                                : 'Account Number'
                            }`
                          )
                        }
                        className="p-1.5 rounded-md hover:bg-muted text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                        title="Copy Number"
                      >
                        {copiedField === `acc-${acc._id}` ? (
                          <Check className="size-3.5 text-amber-700" />
                        ) : (
                          <Copy className="size-3.5" />
                        )}
                      </button>
                    </div>
                  ) : null}

                  {acc.iban ? (
                    <div className="p-2.5 rounded-xl bg-muted/40 border border-border/60 flex items-center justify-between">
                      <div className="min-w-0">
                        <span className="text-[9px] font-mono uppercase text-muted-foreground block">
                          IBAN Number
                        </span>
                        <span className="font-mono text-xs font-semibold text-foreground break-all block uppercase">
                          {acc.iban}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopy(acc.iban, `iban-${acc._id}`, `${acc.bankName} IBAN`)}
                        className="p-1.5 rounded-md hover:bg-muted text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                        title="Copy IBAN"
                      >
                        {copiedField === `iban-${acc._id}` ? (
                          <Check className="size-3.5 text-amber-700" />
                        ) : (
                          <Copy className="size-3.5" />
                        )}
                      </button>
                    </div>
                  ) : null}
                </div>
              </div>
            ))}

            <div className="mt-5 p-4 rounded-2xl border border-border/70 bg-muted/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h4 className="text-xs font-semibold text-foreground font-serif">
                  Completed your payment transfer?
                </h4>
                <p className="text-[11px] text-muted-foreground mt-0.5">
                  Send your transfer receipt screenshot to our official WhatsApp concierge for immediate appraisal & order dispatch.
                </p>
              </div>
              <Button
                type="button"
                onClick={() => handleWhatsAppReceipt()}
                className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs h-9 px-4 shrink-0 gap-2 cursor-pointer shadow-xs"
              >
                <MessageCircle className="size-3.5" />
                <span>WhatsApp Payment Confirmation</span>
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
