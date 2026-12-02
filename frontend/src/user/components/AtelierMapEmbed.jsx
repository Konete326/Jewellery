import React from 'react';
import { MapPin, Navigation, Star, ExternalLink, HeartHandshake } from 'lucide-react';
import { STORE_INFO } from '@/constants/storeInfo';
import { GooglePlaceReviewBadge } from '@/user/components/GooglePlaceReviewBadge';

export function AtelierMapEmbed() {
  const reviewUrl = STORE_INFO.social.googleReviewUrl || 'https://maps.app.goo.gl/49w2MCbeJfqTc8hT7';

  return (
    <section className="w-full mt-10">
      <div className="rounded-xl border border-border bg-white dark:bg-card p-5 sm:p-7 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <MapPin className="size-4 text-amber-800 shrink-0" />
              <h3 className="text-xl sm:text-2xl font-serif font-light text-foreground tracking-tight">
                Outlet Location & Directions
              </h3>
            </div>
            <p className="text-xs text-muted-foreground font-light leading-relaxed">
              Visit our showroom in Murshid Sunaar Tower, Saddar, Karachi.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <GooglePlaceReviewBadge variant="button" />

            <a
              href={STORE_INFO.social.googleMapsDirections}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[40px] px-4 py-2 rounded-lg bg-foreground text-background hover:bg-neutral-800 text-xs uppercase tracking-wider font-medium transition-colors shrink-0 cursor-pointer"
            >
              <Navigation className="size-3.5 text-amber-400" />
              <span>Get Driving Directions</span>
              <ExternalLink className="size-3 text-neutral-400" />
            </a>
          </div>
        </div>

        <GooglePlaceReviewBadge variant="card" />

        <div className="relative w-full h-[380px] sm:h-[450px] rounded-lg overflow-hidden border border-border bg-muted/30">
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

          <div className="hidden sm:flex absolute bottom-4 left-4 z-10 items-center gap-3 p-3.5 rounded-lg bg-white/95 dark:bg-stone-900/95 border border-neutral-200 dark:border-neutral-700 shadow-sm max-w-lg">
            <MapPin className="size-4 text-amber-800 dark:text-amber-400 shrink-0" />
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <h4 className="font-serif text-xs font-semibold text-foreground truncate">
                  Khalil & Sons Jewellers
                </h4>
                <div className="inline-flex items-center gap-1 text-[10px] font-mono font-medium text-amber-700 dark:text-amber-400">
                  <Star className="size-3 fill-amber-400 text-amber-400" />
                  <span>5.0</span>
                </div>
              </div>
              <p className="text-[11px] text-muted-foreground line-clamp-1 mt-0.5">
                {STORE_INFO.address.full}
              </p>
            </div>
            <div className="flex items-center gap-2 pl-2 border-l border-border shrink-0">
              <a
                href={reviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] font-mono font-medium text-amber-700 dark:text-amber-400 hover:underline flex items-center gap-1"
                title="Review on Google Maps"
              >
                <HeartHandshake className="size-3 text-amber-600" />
                <span>Review</span>
              </a>
              <span className="text-muted-foreground">•</span>
              <a
                href={STORE_INFO.social.googleMapsDirections}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] font-mono text-foreground hover:underline"
              >
                Maps &rarr;
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
