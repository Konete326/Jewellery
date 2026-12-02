import React from 'react';

export function SupplierMetrics({ suppliers = [], pagination = {} }) {
  const total = pagination.total ?? suppliers.length;
  const activeCount = suppliers.filter((s) => s.status === 'active').length;
  const archivedCount = suppliers.filter((s) => s.status === 'archived').length;

  const categoryFrequency = suppliers.reduce((acc, s) => {
    (s.suppliedCategories || []).forEach((cat) => {
      acc[cat] = (acc[cat] || 0) + 1;
    });
    return acc;
  }, {});

  const topCategory = Object.entries(categoryFrequency).sort((a, b) => b[1] - a[1])[0]?.[0] || 'Gold';

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
      <div className="rounded-lg border border-border bg-card p-4">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
            Total Partners
          </span>
          <span className="text-[10px] font-mono text-muted-foreground/70">ALL</span>
        </div>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="font-serif text-2xl font-semibold tracking-tight text-foreground tabular-nums">
            {total}
          </span>
          <span className="text-[10px] font-mono text-muted-foreground">Registered</span>
        </div>
      </div>

      <div className="rounded-lg border border-border bg-card p-4">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
            Active Accounts
          </span>
          <span className="text-[10px] font-mono text-emerald-700 dark:text-emerald-400">LIVE</span>
        </div>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="font-serif text-2xl font-semibold tracking-tight text-emerald-700 dark:text-emerald-400 tabular-nums">
            {activeCount}
          </span>
          <span className="text-[10px] font-mono text-muted-foreground">Active Supply</span>
        </div>
      </div>

      <div className="rounded-lg border border-border bg-card p-4">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
            Archived Ledger
          </span>
          <span className="text-[10px] font-mono text-muted-foreground/70">ARCH</span>
        </div>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="font-serif text-2xl font-semibold tracking-tight text-foreground tabular-nums">
            {archivedCount}
          </span>
          <span className="text-[10px] font-mono text-muted-foreground">Preserved</span>
        </div>
      </div>

      <div className="rounded-lg border border-border bg-card p-4">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
            Primary Material
          </span>
          <span className="text-[10px] font-mono text-amber-700 dark:text-amber-400">TOP</span>
        </div>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="font-serif text-xl font-semibold tracking-tight text-foreground">
            {topCategory}
          </span>
          <span className="text-[10px] font-mono text-muted-foreground">Category</span>
        </div>
      </div>
    </div>
  );
}

