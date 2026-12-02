import React, { useState } from 'react';
import { MapPin, Navigation, ExternalLink, Clock, Star, Copy, Check } from 'lucide-react';
import { GooglePlaceReviewBadge } from '@/user/components/GooglePlaceReviewBadge';
import { STORE_INFO } from '@/constants/storeInfo';
import { toast } from 'sonner';

export function AtelierInteractiveMap({ onOpenAppointment }) {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = () => {
    try {
      navigator.clipboard.writeText(STORE_INFO.address.full);
      setCopied(true);
      toast.success('Showroom address copied to clipboard');
      setTimeout(() => setCopied(false), 2500);
    } catch {
      toast.error('Unable to copy address');
    }
  };

  return (
    <section className="w-full mt-10">
      <div className="rounded-xl border border-border bg-card p-5 sm:p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="block text-[11px] font-mono uppercase tracking-[0.2em] text-amber-800 dark:text-amber-400 mb-1.5">
              Historic Jewellery Quarter · Saddar
            </span>
            <h3 className="text-2xl sm:text-3xl font-serif font-light text-foreground tracking-tight">
              Visit Our Saddar Showroom
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground font-light mt-1">
              Located in Murshid Sunaar Tower near Regal Chowk, Saddar, Karachi.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <GooglePlaceReviewBadge variant="button" />

            <a
              href={STORE_INFO.social.googleMapsDirections}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-lg bg-foreground text-background hover:bg-neutral-800 text-xs uppercase tracking-wider font-medium transition-colors cursor-pointer"
            >
              <Navigation className="size-3.5 text-amber-400" />
              <span>Get Directions</span>
              <ExternalLink className="size-3 text-neutral-400" />
            </a>
          </div>
        </div>

        <GooglePlaceReviewBadge variant="card" />

        <div className="relative w-full h-[400px] sm:h-[480px] rounded-lg overflow-hidden border border-border bg-muted/40">
          <iframe
            src={STORE_INFO.social.googleMapsEmbed}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            title="Khalil & Sons Jewellers Location on Google Maps"
            className="w-full h-full"
          />

          <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:max-w-md z-10 p-4 rounded-lg bg-background/95 border border-border shadow-sm space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-2.5">
                <MapPin className="size-4 text-amber-800 shrink-0 mt-0.5" />
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-serif text-sm font-semibold text-foreground">
                      Khalil & Sons Jewellers
                    </h4>
                    <span className="inline-flex items-center gap-0.5 text-[10px] font-mono font-medium text-foreground">
                      <Star className="size-2.5 fill-amber-500 text-amber-500" />
                      5.0
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">
                    {STORE_INFO.address.full}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopyAddress}
                className="p-1.5 text-muted-foreground hover:text-foreground rounded-lg hover:bg-muted transition-colors cursor-pointer shrink-0"
                title="Copy address"
              >
                {copied ? <Check className="size-4 text-emerald-600" /> : <Copy className="size-4" />}
              </button>
            </div>

            <div className="flex items-center justify-between text-xs pt-2 border-t border-border/80">
              <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                <Clock className="size-3 text-neutral-500" />
                <span>Mon – Sat: 2:00 PM – 9:00 PM (Fri: 3:30 PM – 9:30 PM)</span>
              </div>

              {onOpenAppointment && (
                <button
                  type="button"
                  onClick={onOpenAppointment}
                  className="text-xs text-foreground hover:underline font-medium cursor-pointer"
                >
                  Book Private Viewing
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
