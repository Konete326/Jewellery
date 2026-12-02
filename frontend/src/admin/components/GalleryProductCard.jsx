import React, { useState } from 'react';
import { Pencil, Trash2, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function GalleryProductCard({ item, onEdit, onDelete }) {
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <div className="group relative rounded-lg border border-border bg-card overflow-hidden hover:border-foreground/30 transition-none flex flex-col justify-between h-full">
      <div className="aspect-[4/3] w-full overflow-hidden bg-muted relative">
        {!imageLoaded && (
          <div className="absolute inset-0 bg-muted flex items-center justify-center">
            <span className="size-4 rounded-full border-2 border-border border-t-foreground animate-spin" />
          </div>
        )}
        <img
          src={item.imageUrl}
          alt={item.title}
          loading="lazy"
          onLoad={() => setImageLoaded(true)}
          className={`size-full object-cover ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />

        <div className="absolute top-2.5 left-2.5 z-10">
          <span className="inline-flex items-center px-2 py-0.5 rounded font-mono text-[10px] uppercase tracking-wider bg-background/95 text-foreground border border-border">
            {item.category || 'Bridal Sets'}
          </span>
        </div>
      </div>

      <div className="p-3.5 flex flex-col flex-1 justify-between gap-3">
        <div>
          <h4 className="font-serif text-sm sm:text-base font-semibold text-foreground leading-snug line-clamp-2">
            {item.title}
          </h4>
          {item.description ? (
            <p className="text-xs text-muted-foreground mt-1 line-clamp-2 leading-relaxed">
              {item.description}
            </p>
          ) : (
            <p className="text-xs text-muted-foreground/60 italic mt-1">
              Bespoke piece
            </p>
          )}
        </div>

        <div className="pt-2 border-t border-border/60 flex items-center justify-between gap-2">
          <span className="text-[10px] font-mono text-muted-foreground inline-flex items-center gap-1 tabular-nums">
            <Calendar className="size-3" />
            {new Date(item.createdAt).toLocaleDateString()}
          </span>

          <div className="flex items-center gap-1">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => onEdit?.(item)}
              className="size-7 text-muted-foreground hover:text-foreground cursor-pointer"
              title="Edit masterpiece details"
            >
              <Pencil className="size-3.5" />
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => onDelete?.(item)}
              className="size-7 text-muted-foreground hover:text-rose-500 hover:bg-rose-500/10 cursor-pointer"
              title="Delete piece from catalog"
            >
              <Trash2 className="size-3.5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}