import React from 'react';

export function ProductAdminMetrics({ products = [] }) {
  const totalProducts = products.length;
  const publishedCount = products.filter((p) => p.isPublished).length;
  const totalStockUnits = products.reduce((sum, p) => sum + (Number(p.stock) || 0), 0);
  const totalGoldGrams = products.reduce((sum, p) => sum + ((Number(p.netWeight) || 0) * (Number(p.stock) || 0)), 0);
  const totalValuation = products.reduce((sum, p) => {
    const unitPrice = Number(p.calculatedPrice) || Number(p.price) || 0;
    const qty = Number(p.stock) || 0;
    return sum + (unitPrice * qty);
  }, 0);

  const formatPKR = (amount) => {
    return new Intl.NumberFormat('en-PK', {
      style: 'currency',
      currency: 'PKR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      <div className="p-4 rounded-lg border border-border bg-card">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
            Total Inventory
          </span>
          <span className="text-[10px] font-mono text-muted-foreground/70">
            CATALOG
          </span>
        </div>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="font-serif text-2xl font-semibold tracking-tight text-foreground tabular-nums">
            {totalProducts}
          </span>
          <span className="text-xs text-muted-foreground">Products</span>
        </div>
      </div>

      <div className="p-4 rounded-lg border border-border bg-card">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
            Published Live
          </span>
          <span className="text-[10px] font-mono text-emerald-700 dark:text-emerald-400">
            LIVE
          </span>
        </div>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="font-serif text-2xl font-semibold tracking-tight text-foreground tabular-nums">
            {publishedCount}
          </span>
          <span className="text-xs text-muted-foreground">Active</span>
        </div>
      </div>

      <div className="p-4 rounded-lg border border-border bg-card">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
            Gold on Hand
          </span>
          <span className="text-[10px] font-mono text-amber-700 dark:text-amber-400 tabular-nums">
            {totalStockUnits} UNITS
          </span>
        </div>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="font-mono text-xl sm:text-2xl font-semibold tracking-tight text-foreground tabular-nums">
            {totalGoldGrams.toFixed(2)}g
          </span>
          <span className="text-xs text-muted-foreground">Pure Au</span>
        </div>
      </div>

      <div className="p-4 rounded-lg border border-border bg-card">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
            Inventory Value
          </span>
          <span className="text-[10px] font-mono text-muted-foreground/70">
            SARAFA
          </span>
        </div>
        <div className="mt-2">
          <span className="font-mono text-sm sm:text-base font-semibold text-foreground tabular-nums break-words">
            {formatPKR(totalValuation)}
          </span>
        </div>
      </div>
    </div>
  );
}
