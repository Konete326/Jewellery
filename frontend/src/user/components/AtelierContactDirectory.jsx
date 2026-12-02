import React from 'react';
import { Mail, MapPin, Phone, Calendar, MessageCircle, Navigation, Clock, ExternalLink } from 'lucide-react';
import { STORE_INFO } from '@/constants/storeInfo';
import { getPersonalizedWhatsAppInquiry } from '@/utils/whatsapp';
import { LuxuryButton } from './LuxuryButton';
import { StoreStatusBadge } from '@/components/StoreStatusBadge';

export function AtelierContactDirectory({ onOpenAppointment }) {
  const whatsappUrl = getPersonalizedWhatsAppInquiry();

  return (
    <div className="rounded-xl border border-border bg-white dark:bg-card p-5 sm:p-7 flex flex-col justify-between h-full gap-4">
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-0.5">
          <h2 className="text-xl sm:text-2xl font-serif font-light text-foreground tracking-tight">
            Contact Directory
          </h2>
          <p className="text-xs text-muted-foreground font-light leading-relaxed">
            Direct phone, email, and location details for our Saddar, Karachi showroom.
          </p>
        </div>
        <StoreStatusBadge variant="compact" className="shrink-0" />
      </div>

      <div className="relative overflow-hidden rounded-lg border border-border bg-muted/30 p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1 min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-[10px] uppercase font-mono tracking-widest text-amber-900 dark:text-amber-300 font-semibold">
                Saddar, Karachi Showroom
              </span>
              <span className="text-[9px] font-mono uppercase tracking-wider text-muted-foreground">
                · AU 916.6
              </span>
            </div>
            <p className="font-serif text-sm font-medium text-foreground tracking-tight">
              Murshid Sunaar Tower, Dr. Daud Pota Road
            </p>
            <div className="flex items-center gap-2 text-[11px] font-mono text-muted-foreground flex-wrap pt-0.5">
              <span className="inline-flex items-center gap-1">
                <MapPin className="size-3 text-amber-700 shrink-0" />
                Near Regal Chowk, Saddar
              </span>
              <span>•</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="size-3 text-amber-700 shrink-0" />
                2:00 PM - 9:00 PM (Fri 3:30 PM)
              </span>
            </div>
          </div>

          <a
            href={STORE_INFO.social.googleMapsDirections}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-lg border border-border bg-background hover:bg-muted text-foreground text-[10px] font-mono uppercase tracking-wider transition-none"
            title="Open directions in Google Maps"
          >
            <Navigation className="size-3 text-amber-700" />
            <span className="hidden sm:inline">Directions</span>
            <ExternalLink className="size-2.5 text-muted-foreground" />
          </a>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-start gap-2.5 p-3 rounded-lg border border-border bg-white hover:border-neutral-400 hover:bg-neutral-50 transition-none"
        >
          <MessageCircle className="size-4 text-amber-800 shrink-0 mt-0.5" />
          <div className="flex-1 min-w-0">
            <span className="text-[10px] uppercase font-mono tracking-wider text-amber-900 block">WhatsApp</span>
            <span className="text-xs font-medium text-foreground block break-words">{STORE_INFO.phone.mobileFormatted}</span>
          </div>
        </a>

        <a
          href={`tel:${STORE_INFO.phone.landline}`}
          className="group flex items-start gap-2.5 p-3 rounded-lg border border-border bg-white hover:border-neutral-400 hover:bg-neutral-50 transition-none"
        >
          <Phone className="size-4 text-neutral-600 shrink-0 mt-0.5" />
          <div className="flex-1 min-w-0">
            <span className="text-[10px] uppercase font-mono tracking-wider text-neutral-500 block">Landline</span>
            <span className="text-xs font-medium text-foreground block break-words">{STORE_INFO.phone.landlineFormatted}</span>
          </div>
        </a>

        <a
          href={`mailto:${STORE_INFO.email}`}
          className="group flex items-start gap-2.5 p-3 rounded-lg border border-border bg-white hover:border-neutral-400 hover:bg-neutral-50 transition-none"
        >
          <Mail className="size-4 text-neutral-600 shrink-0 mt-0.5" />
          <div className="flex-1 min-w-0">
            <span className="text-[10px] uppercase font-mono tracking-wider text-neutral-500 block">Email</span>
            <span className="text-xs font-medium text-foreground block break-all">{STORE_INFO.email}</span>
          </div>
        </a>

        <a
          href={STORE_INFO.social.googleMaps}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-start gap-2.5 p-3 rounded-lg border border-border bg-white hover:border-neutral-400 hover:bg-neutral-50 transition-none"
        >
          <MapPin className="size-4 text-neutral-600 shrink-0 mt-0.5" />
          <div className="flex-1 min-w-0">
            <span className="text-[10px] uppercase font-mono tracking-wider text-neutral-500 block">Showroom</span>
            <span className="text-xs font-medium text-foreground block break-words">{STORE_INFO.address.short}</span>
          </div>
        </a>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 border-t border-border/80">
        <div className="flex items-center gap-3 flex-wrap">
          <a
            href={STORE_INFO.social.googleMapsDirections}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-neutral-600 dark:text-neutral-400 hover:text-foreground transition-colors"
          >
            <Navigation className="size-3.5" />
            <span>Maps & Directions &rarr;</span>
          </a>
        </div>

        {onOpenAppointment && (
          <LuxuryButton
            onClick={onOpenAppointment}
            variant="gold"
            size="sm"
            icon={<Calendar className="size-3 text-amber-200" />}
          >
            Book Private Visit
          </LuxuryButton>
        )}
      </div>
    </div>
  );
}
