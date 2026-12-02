import React from 'react';
import { formatPKR } from '@/utils/pricing';

export function OrdersMetrics({ orders = [] }) {
  const total = orders.length;
  const pendingCount = orders.filter((o) => o.orderStatus === 'Pending').length;
  const inWorkshopCount = orders.filter(
    (o) => o.orderStatus === 'Confirmed' || o.orderStatus === 'Processing'
  ).length;
  const readyOrDelivered = orders.filter(
    (o) => o.orderStatus === 'Ready' || o.orderStatus === 'Delivered'
  ).length;
  const unpaidOrPartial = orders.filter(
    (o) => o.paymentStatus === 'Unpaid' || o.paymentStatus === 'Partial'
  ).length;

  const totalValue = orders.reduce((sum, o) => sum + (Number(o.totalAmount) || 0), 0);

  const cards = [
    {
      label: 'Total Orders',
      value: total,
      sub: `${formatPKR(totalValue)} volume`,
      code: 'ALL'
    },
    {
      label: 'Pending Verification',
      value: pendingCount,
      sub: 'Awaiting review',
      code: 'REVIEW'
    },
    {
      label: 'In Workshop',
      value: inWorkshopCount,
      sub: 'Confirmed & crafting',
      code: 'CRAFT'
    },
    {
      label: 'Ready & Collected',
      value: readyOrDelivered,
      sub: 'Showroom pickup',
      code: 'PICKUP'
    },
    {
      label: 'Payment Pending',
      value: unpaidOrPartial,
      sub: 'Unpaid or partial',
      code: 'DUE'
    }
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
      {cards.map((c) => (
        <div
          key={c.label}
          className="p-4 rounded-lg border border-border bg-card flex flex-col justify-between"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">{c.label}</span>
            <span className="text-[10px] font-mono text-muted-foreground/70">{c.code}</span>
          </div>
          <div>
            <span className="font-serif text-2xl font-semibold tracking-tight text-foreground tabular-nums block">
              {c.value}
            </span>
            <p className="text-[11px] text-muted-foreground mt-0.5 tabular-nums">{c.sub}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
