import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';
import { cn } from '@/lib/utils';

export function ShopTileLabel({
  title,
  subtitle,
  price,
  href,
  onAddToCart,
  className
}) {
  return (
    <div
      className={cn(
        'absolute inset-x-0 bottom-0 p-2 sm:p-3 pointer-events-none z-20',
        className
      )}
    >
      <div className="relative overflow-hidden rounded-lg border border-border/80 bg-background/95 dark:bg-card/95 p-2.5 sm:p-3 shadow-sm pointer-events-auto space-y-2">
        <div className="space-y-0.5">
          {subtitle && (
            <span className="block text-[9px] font-mono tracking-widest uppercase text-muted-foreground">
              {subtitle}
            </span>
          )}

          {href ? (
            <Link
              to={href}
              className="group/link block focus:outline-none"
            >
              <h3 className="font-serif text-xs sm:text-sm font-medium leading-snug text-foreground line-clamp-2 group-hover/link:text-amber-700 transition-colors">
                {title}
              </h3>
            </Link>
          ) : (
            <h3 className="font-serif text-xs sm:text-sm font-medium leading-snug text-foreground line-clamp-2">
              {title}
            </h3>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-border/50">
          <span className="font-mono text-xs sm:text-sm font-semibold tracking-tight text-foreground whitespace-nowrap tabular-nums">
            {price || 'Price on Inquiry'}
          </span>

          {onAddToCart && (
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onAddToCart();
              }}
              className="min-h-[32px] px-2.5 sm:px-3 rounded-md bg-foreground text-background hover:bg-foreground/90 active:opacity-90 transition-colors flex items-center gap-1.5 text-[10px] sm:text-[11px] font-mono uppercase tracking-wider cursor-pointer shrink-0 focus:outline-none"
              title="Add to Atelier Bag"
              aria-label={`Add ${title} to bag`}
            >
              <ShoppingBag className="size-3" />
              <span>Add</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
