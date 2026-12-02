import React, { useState, useEffect } from 'react';
import { ratesApi } from '@/api/ratesApi';
import { formatPKR } from '@/utils/pricing';
import { cn } from '@/lib/utils';

export function ShopLiveGoldTicker({ className }) {
  const [rates, setRates] = useState(null);

  useEffect(() => {
    let isMounted = true;
    ratesApi.getRates({ silent: true })
      .then((res) => {
        if (isMounted && res?.data) {
          setRates(res.data);
        }
      })
      .catch(() => {});

    return () => {
      isMounted = false;
    };
  }, []);

  const rate24kTola = Number(rates?.rate24k?.perTola) || Number(rates?.k24?.perTola) || 0;
  const rate22kTola = Number(rates?.rate22k?.perTola) || Number(rates?.k22?.perTola) || 0;
  const rate21kTola = Number(rates?.rate21k?.perTola) || Number(rates?.k21?.perTola) || 0;

  if (!rates && !rate24kTola) return null;

  return (
    <div
      className={cn(
        'w-full overflow-hidden rounded-lg border border-border bg-card px-3 py-2 sm:px-4 sm:py-2.5',
        className
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-4 text-xs font-mono">
        <div className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-emerald-600 shrink-0" />
          <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-widest text-amber-900 dark:text-amber-300">
            Sarafa Live Rates
          </span>
          <span className="text-[10px] font-sans text-muted-foreground hidden md:inline">
            • Saddar Karachi Benchmark
          </span>
        </div>

        <div className="flex items-center gap-2 sm:gap-4 flex-wrap text-[11px]">
          {rate24kTola > 0 && (
            <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded border border-border bg-background">
              <span className="text-muted-foreground uppercase text-[10px]">24K:</span>
              <strong className="text-foreground font-semibold">
                {formatPKR(rate24kTola)}
              </strong>
              <span className="text-[9px] text-muted-foreground font-sans">/tola</span>
            </div>
          )}

          {rate22kTola > 0 && (
            <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded border border-border bg-background">
              <span className="text-muted-foreground uppercase text-[10px]">22K:</span>
              <strong className="text-foreground font-semibold">
                {formatPKR(rate22kTola)}
              </strong>
              <span className="text-[9px] text-muted-foreground font-sans">/tola</span>
            </div>
          )}

          {rate21kTola > 0 && (
            <div className="hidden lg:inline-flex items-center gap-1.5 px-2 py-0.5 rounded border border-border bg-background">
              <span className="text-muted-foreground uppercase text-[10px]">21K:</span>
              <strong className="text-foreground font-semibold">
                {formatPKR(rate21kTola)}
              </strong>
              <span className="text-[9px] text-muted-foreground font-sans">/tola</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

