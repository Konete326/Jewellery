import { X } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ComingSoonModal({ isOpen, onClose, provider = "Social Provider" }) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs transition-opacity"
      onPointerDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-sm rounded-xl border border-border bg-card p-6 shadow-lg text-card-foreground animate-in fade-in zoom-in-95 duration-200">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-3 top-3 size-9 flex items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground transition-colors cursor-pointer"
        >
          <X className="size-4" />
        </button>

        <div className="flex flex-col items-center text-center pt-2">
          <span className="mb-3 font-mono text-[10px] uppercase tracking-[0.25em] text-amber-700 dark:text-amber-400">
            AU · 999.0 · Khalil &amp; Sons
          </span>

          <h3 className="font-serif font-semibold text-lg tracking-tight">
            {provider} Login Coming Soon
          </h3>

          <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
            Social sign-in with {provider} will be available soon.
            Please use your email and password to sign in.
          </p>

          <div className="mt-6 w-full flex flex-col gap-2">
            <Button
              onClick={onClose}
              className="w-full h-10 bg-foreground text-background hover:opacity-90"
            >
              Continue With Email
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
