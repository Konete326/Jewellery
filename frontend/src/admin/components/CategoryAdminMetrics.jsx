import React from 'react';

export function CategoryAdminMetrics({ categories = [] }) {
  const totalCategories = categories.length;
  const activeCount = categories.filter((c) => c.isActive).length;
  const hiddenCount = totalCategories - activeCount;
  const totalPieces = categories.reduce((sum, c) => sum + (c.itemCount || 0), 0);

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      <div className="p-4 rounded-lg border border-border bg-card">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
            Total Categories
          </span>
          <span className="text-[10px] font-mono text-muted-foreground/70">
            ALL
          </span>
        </div>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="font-serif text-2xl font-semibold tracking-tight text-foreground tabular-nums">
            {totalCategories}
          </span>
          <span className="text-xs text-muted-foreground">Collections</span>
        </div>
      </div>

      <div className="p-4 rounded-lg border border-border bg-card">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
            Active / Live
          </span>
          <span className="text-[10px] font-mono text-emerald-700 dark:text-emerald-400">
            LIVE
          </span>
        </div>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="font-serif text-2xl font-semibold tracking-tight text-foreground tabular-nums">
            {activeCount}
          </span>
          <span className="text-xs text-muted-foreground">Visible</span>
        </div>
      </div>

      <div className="p-4 rounded-lg border border-border bg-card">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
            Hidden
          </span>
          <span className="text-[10px] font-mono text-muted-foreground/70">
            DRAFT
          </span>
        </div>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="font-serif text-2xl font-semibold tracking-tight text-foreground tabular-nums">
            {hiddenCount}
          </span>
          <span className="text-xs text-muted-foreground">Unpublished</span>
        </div>
      </div>

      <div className="p-4 rounded-lg border border-border bg-card">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
            Cataloged Pieces
          </span>
          <span className="text-[10px] font-mono text-muted-foreground/70">
            ITEMS
          </span>
        </div>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="font-serif text-2xl font-semibold tracking-tight text-foreground tabular-nums">
            {totalPieces}
          </span>
          <span className="text-xs text-muted-foreground">Total Items</span>
        </div>
      </div>
    </div>
  );
}