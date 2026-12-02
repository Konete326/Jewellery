import React from 'react'
import { Phone, MessageCircle, Calendar, Navigation, Clock } from 'lucide-react'
import { STORE_INFO } from '@/constants/storeInfo'
import { getPersonalizedWhatsAppInquiry } from '@/utils/whatsapp'
import { getStoreStatus } from '@/utils/storeStatus'
import { cn } from '@/lib/utils'
import { LuxuryButton } from './LuxuryButton'

const WEEKLY_SCHEDULE = [
  { days: 'Monday – Thursday', hours: '2:00 PM – 9:00 PM', note: 'Regular Outlet Hours', status: 'Open' },
  { days: 'Friday', hours: '3:30 PM – 9:30 PM', note: 'Opens After Jummah Prayers', status: 'Open' },
  { days: 'Saturday', hours: '2:00 PM – 9:00 PM', note: 'Weekend Consultations', status: 'Open' },
  { days: 'Sunday', hours: 'Closed', note: 'Weekly Rest Day', status: 'Closed' }
]

const ERAS = [
  {
    year: '1992',
    title: 'The Handcrafted Workshop',
    location: 'Murshid Bazaar, Saddar',
    description: 'Founded by master craftsman Mr. Khalil Ahmed. Built on traditional filigree wirework, hand-forged gold bangles (kadas), and bridal sets for Karachi families.',
    highlight: 'Foundations'
  },
  {
    year: '2010',
    title: 'Sarafa Hallmarks & Purity Standards',
    location: 'Murshid Sunaar Tower',
    description: 'Established verified purity testing in Saddar Sarafa, guaranteeing certified 22K (.916), 21K (.875), and 18K (.750) fine gold with transparent buy-back terms.',
    highlight: 'Hallmark Standard'
  },
  {
    year: 'Present',
    title: 'Custom Design & Heritage Craft',
    location: 'Flagship Showroom #2',
    description: 'The next generation brought 3D CAD previewing alongside hand-carving, allowing families to review proportions before gold casting.',
    highlight: 'Bespoke Craft'
  }
]

const PILLARS = [
  {
    stamp: 'AU · 916.6',
    title: 'Lifetime Hallmark Guarantee',
    description: 'Every piece is crafted in certified 22K (.916) or 21K (.875) gold with verified assay hallmarks and transparent buy-back terms.'
  },
  {
    stamp: 'EST · 1992',
    title: 'Mughal Filigree & Hand-Forged Kadas',
    description: 'Handcrafted wire by wire using traditional soldering techniques that preserve South Asian goldsmithing heritage.'
  },
  {
    stamp: 'NAT · POLKI',
    title: 'Natural Diamonds & Uncut Polki',
    description: 'Only natural, conflict-free diamonds and jadau uncut polki stones set securely by our in-house master karigars.'
  },
  {
    stamp: 'SHOP · #02',
    title: 'Single Authentic Outlet',
    description: 'We operate exclusively from Shop #2, Murshid Sunaar Tower, Dr. Daud Pota Road, Saddar, Karachi. No other branches.'
  }
]

export function BrandChronicle({ onOpenAppointment }) {
  const storeStatus = getStoreStatus()
  const whatsappUrl = getPersonalizedWhatsAppInquiry({
    customMessage: 'I would like to learn more about your jewellery and custom bridal sets.'
  })

  return (
    <section className="relative w-full max-w-7xl xl:max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
      <div className="text-center max-w-3xl mx-auto space-y-3 mb-14 md:mb-20">
        <span className="text-xs uppercase tracking-[0.25em] text-amber-800 dark:text-amber-400 font-medium font-mono">
          Three Decades of Goldsmithing • Saddar, Karachi
        </span>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-light text-foreground tracking-tight">
          The Journey of Khalil & Sons
        </h2>
        <p className="text-sm sm:text-base text-muted-foreground font-light leading-relaxed">
          From a family workshop in Murshid Bazaar to a trusted showroom in Murshid Sunaar Tower, Saddar.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-16 md:mb-24">
        {ERAS.map((era) => (
          <div
            key={era.year}
            className="relative rounded-xl border border-border bg-card p-6 sm:p-8 flex flex-col justify-between hover:border-amber-600/40 transition-colors"
          >
            <div className="space-y-4">
              <div className="flex items-baseline justify-between gap-3 border-b border-border/60 pb-3">
                <span className="text-2xl sm:text-3xl font-serif font-light text-amber-800 dark:text-amber-400">
                  {era.year}
                </span>
                <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-muted-foreground">
                  {era.highlight}
                </span>
              </div>
              <h3 className="text-lg sm:text-xl font-medium text-foreground tracking-tight">
                {era.title}
              </h3>
              <p className="text-xs font-mono text-muted-foreground">
                {era.location}
              </p>
              <p className="text-xs sm:text-sm text-muted-foreground font-light leading-relaxed">
                {era.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mb-16 md:mb-24">
        <div className="text-center max-w-2xl mx-auto space-y-2 mb-10">
          <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground font-mono font-medium">
            Our Guarantees
          </span>
          <h3 className="text-2xl sm:text-3xl font-serif font-light text-foreground">
            Built on Trust, Purity & Transparency
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-border rounded-xl overflow-hidden bg-card">
          {PILLARS.map((pillar) => (
            <div
              key={pillar.title}
              className="p-6 sm:p-7 border-r border-b border-border space-y-3"
            >
              <span className="inline-block text-[10px] font-mono uppercase tracking-[0.2em] text-amber-800 dark:text-amber-400 border-b border-amber-600/40 pb-1">
                {pillar.stamp}
              </span>
              <h4 className="text-sm font-medium text-foreground tracking-tight">
                {pillar.title}
              </h4>
              <p className="text-xs text-muted-foreground font-light leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div id="visiting-hours" className="scroll-mt-28 rounded-xl border border-border bg-card p-6 sm:p-10 md:p-12 space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-border pb-8">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className={cn(
                "size-2 rounded-full shrink-0",
                storeStatus.isOpen ? "bg-emerald-600" : "bg-amber-700"
              )} />
              <span className="text-xs font-mono font-semibold tracking-widest uppercase text-foreground">
                {storeStatus.isOpen ? "Showroom Open Now" : "Showroom Currently Closed"}
              </span>
              <span className="text-[11px] font-mono text-muted-foreground">
                • {storeStatus.scheduleText}
              </span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-serif font-light text-foreground">
              Showroom Visiting Hours
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground font-light max-w-xl leading-relaxed">
              Located at {STORE_INFO.address.full}. Walk-in visitors and private bridal consultations are welcome during outlet hours.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={STORE_INFO.social.googleMapsDirections}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto"
            >
              <LuxuryButton
                variant="gold"
                className="w-full sm:w-auto"
                icon={<Navigation className="size-4 text-amber-200" />}
              >
                Get Directions
              </LuxuryButton>
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto"
            >
              <LuxuryButton
                variant="charcoal"
                className="w-full sm:w-auto"
                icon={<MessageCircle className="size-4 text-amber-200" />}
              >
                WhatsApp Showroom
              </LuxuryButton>
            </a>
            {onOpenAppointment && (
              <LuxuryButton
                onClick={onOpenAppointment}
                variant="charcoal"
                className="w-full sm:w-auto"
                icon={<Calendar className="size-4 text-amber-200" />}
              >
                Book Private Visit
              </LuxuryButton>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {WEEKLY_SCHEDULE.map((item) => {
            const isClosed = item.status === 'Closed'
            return (
              <div
                key={item.days}
                className={cn(
                  "p-4 rounded-lg border flex flex-col justify-between gap-3",
                  isClosed
                    ? "border-border/70 bg-muted/40 opacity-80"
                    : "border-border bg-background"
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-foreground font-mono">
                    {item.days}
                  </span>
                  <span className={cn(
                    "text-[10px] font-mono uppercase tracking-wider font-semibold",
                    isClosed
                      ? "text-muted-foreground"
                      : "text-emerald-700 dark:text-emerald-400"
                  )}>
                    {item.status}
                  </span>
                </div>
                <div>
                  <div className="text-sm sm:text-base font-semibold text-foreground font-mono tracking-tight">
                    {item.hours}
                  </div>
                  <div className="text-[11px] text-muted-foreground font-light mt-0.5">
                    {item.note}
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground border-t border-border/60">
          <div className="flex flex-wrap items-center gap-4 font-mono">
            <span className="flex items-center gap-1.5">
              <Phone className="size-3.5 text-amber-700" />
              <span>{STORE_INFO.phone.landlineFormatted}</span>
            </span>
            <span className="flex items-center gap-1.5">
              <MessageCircle className="size-3.5 text-emerald-700" />
              <span>{STORE_INFO.phone.mobile}</span>
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="size-3.5 text-amber-700" />
              <span>Asia/Karachi (PKT, UTC+5)</span>
            </span>
          </div>
          <span className="text-[11px] font-light text-muted-foreground">
            Direct assistance for bridal and custom orders
          </span>
        </div>
      </div>
    </section>
  )
}
