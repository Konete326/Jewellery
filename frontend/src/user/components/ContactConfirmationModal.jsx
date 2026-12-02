import React from 'react';
import { useNavigate } from 'react-router-dom';
import { X, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function ContactConfirmationModal({ isOpen, onClose, inquiryData }) {
  const navigate = useNavigate();

  if (!isOpen) return null;

  const customerName = inquiryData?.customerName || 'Valued Customer';
  const email = inquiryData?.email || 'your email';
  const jewelryType = inquiryData?.jewelryType || 'Jewellery Inquiry';
  const confirmationNumber = `KS-INQ-${Date.now().toString().slice(-6)}`;

  return (
    <div
      onPointerDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 animate-in fade-in duration-200"
    >
      <div
        className="relative w-full max-w-lg rounded-xl border border-border bg-card p-6 sm:p-8 shadow-lg flex flex-col gap-5 text-foreground animate-in zoom-in-95 duration-200"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors cursor-pointer"
        >
          <X className="size-5" />
        </button>

        <div className="flex flex-col items-center text-center gap-2 pt-1">
          <span className="inline-block text-[10px] uppercase font-mono tracking-[0.22em] text-amber-800 dark:text-amber-400 border-b border-amber-600/40 pb-1">
            AU · MESSAGE SENT
          </span>
          <h3 className="font-serif text-2xl font-light text-foreground mt-1">
            Thank You
          </h3>
          <p className="text-xs text-muted-foreground font-light max-w-sm">
            Thank you, <span className="text-foreground font-medium">{customerName}</span>. We have received your message and will respond shortly.
          </p>
        </div>

        <div className="p-4 rounded-lg bg-muted/40 border border-border flex flex-col gap-2.5 text-xs font-light">
          <div className="flex items-center justify-between pb-2 border-b border-border/60">
            <span className="text-muted-foreground font-mono uppercase text-[10px] tracking-wider">Reference ID</span>
            <span className="font-mono font-medium text-foreground">{confirmationNumber}</span>
          </div>

          <div className="flex items-center justify-between pb-2 border-b border-border/60">
            <span className="text-muted-foreground font-mono uppercase text-[10px] tracking-wider">Your Email</span>
            <span className="font-medium text-foreground truncate max-w-[200px]">{email}</span>
          </div>

          <div className="flex items-center justify-between pb-2 border-b border-border/60">
            <span className="text-muted-foreground font-mono uppercase text-[10px] tracking-wider">Interest</span>
            <span className="font-medium text-foreground">{jewelryType}</span>
          </div>

          <div className="pt-1 text-[11px] text-muted-foreground">
            Our showroom team replies within 24 hours.
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            className="w-full sm:flex-1 min-h-[42px] text-xs uppercase tracking-wider cursor-pointer"
          >
            Close
          </Button>

          <Button
            type="button"
            onClick={() => {
              onClose();
              navigate('/masterpieces');
            }}
            className="w-full sm:flex-1 min-h-[42px] bg-[#2d3435] hover:bg-neutral-800 text-white text-xs uppercase tracking-widest gap-2 font-medium cursor-pointer"
          >
            <span>Explore Masterpieces</span>
            <ArrowRight className="size-3.5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
