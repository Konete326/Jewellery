import React from 'react';
import { Button } from '@/components/ui/button';
import { Plus, X, ExternalLink } from 'lucide-react';

export function GalleryBentoHero({ items = [], onOpenUpload, isUploadOpen = false }) {
  const totalCount = items.length;

  const categoryCounts = items.reduce((acc, it) => {
    const cat = it.category || 'Bridal Sets';
    acc[cat] = (acc[cat] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-8">
      <div className="bg-card border-border rounded-lg border p-5 sm:p-6 lg:col-span-5 flex flex-col justify-between">
        <div className="flex flex-wrap items-center justify-between gap-2.5 mb-4 pb-3 border-b border-border/60">
          <div className="flex items-center gap-2">
            <span className="font-mono text-[10px] tracking-widest uppercase text-muted-foreground">
              Atelier Showcase
            </span>
            <span className="text-muted-foreground/40">·</span>
            <span className="font-mono text-[10px] text-emerald-700 dark:text-emerald-400">
              Live
            </span>
          </div>
          <Button
            size="sm"
            variant={isUploadOpen ? 'outline' : 'default'}
            onClick={onOpenUpload}
            className="h-8 gap-1.5 text-xs font-medium cursor-pointer"
          >
            {isUploadOpen ? (
              <>
                <X className="size-3.5" />
                <span>Close Form</span>
              </>
            ) : (
              <>
                <Plus className="size-3.5" />
                <span>New Piece</span>
              </>
            )}
          </Button>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="font-mono text-4xl font-semibold tracking-tight text-foreground tabular-nums">
                {totalCount}
              </span>
              <span className="text-xs uppercase tracking-widest text-muted-foreground font-mono">
                {totalCount === 1 ? 'Masterpiece' : 'Masterpieces'}
              </span>
            </div>
            <p className="text-xs text-muted-foreground mt-1.5 max-w-md">
              Published gallery pieces synced with the storefront catalog.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5 max-w-xs">
            {Object.entries(categoryCounts).slice(0, 4).map(([cat, count]) => (
              <span
                key={cat}
                className="inline-flex items-center gap-1.5 px-2 py-1 rounded bg-muted/60 border border-border text-[10px] font-mono text-foreground tabular-nums"
              >
                <span>{cat}:</span>
                <span className="font-semibold">{count}</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-card border-border rounded-lg border p-5 flex flex-col justify-between lg:col-span-3">
        <div className="flex items-center justify-between pb-3 border-b border-border/60">
          <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
            Showroom Archive
          </span>
          <span className="font-mono text-[10px] text-amber-700 dark:text-amber-400">
            AU · 916.6
          </span>
        </div>

        <div className="my-4">
          <div className="flex items-baseline gap-2">
            <span className="font-mono text-2xl font-semibold text-foreground">
              AU · 22K
            </span>
            <span className="text-[11px] text-muted-foreground uppercase font-mono tracking-wider">
              Assay Certified
            </span>
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            Exhibition archive for bespoke inquiries and showroom viewings.
          </p>
        </div>

        <div className="pt-2.5 border-t border-border/60 flex items-center justify-between text-[11px] text-muted-foreground font-mono">
          <span>Hallmark Verified</span>
          <a
            href="/masterpieces"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-foreground transition-none cursor-pointer"
          >
            <span>Live Catalog</span>
            <ExternalLink className="size-3" />
          </a>
        </div>
      </div>
    </div>
  );
}

