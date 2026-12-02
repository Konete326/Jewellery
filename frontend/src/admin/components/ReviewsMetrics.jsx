import React from 'react';

export function ReviewsMetrics({ reviews = [], loading = false }) {
  const totalReviews = reviews.length;
  const fiveStars = reviews.filter((r) => Number(r.rating) === 5).length;
  const avgRating = totalReviews > 0
    ? (reviews.reduce((sum, r) => sum + (Number(r.rating) || 5), 0) / totalReviews).toFixed(1)
    : '5.0';
  const uniquePieces = new Set(reviews.map((r) => r.masterpieceId || r.masterpieceTitle)).size;

  const cards = [
    {
      title: 'Total Appraisals',
      code: 'ALL',
      value: loading ? '—' : `${totalReviews}`,
      subtext: 'Client reviews'
    },
    {
      title: 'Average Rating',
      code: 'SCORE',
      value: loading ? '—' : `${avgRating} ★`,
      subtext: 'All pieces'
    },
    {
      title: '5-Star Reviews',
      code: '5★',
      value: loading ? '—' : `${fiveStars}`,
      subtext: totalReviews > 0 ? `${Math.round((fiveStars / totalReviews) * 100)}% of total` : '100% of total'
    },
    {
      title: 'Pieces Reviewed',
      code: 'CATALOG',
      value: loading ? '—' : `${uniquePieces}`,
      subtext: 'Unique items'
    }
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {cards.map((card) => (
        <div
          key={card.title}
          className="p-3.5 rounded-lg border border-border bg-card flex flex-col justify-between"
        >
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground truncate">
              {card.title}
            </span>
            <span className="text-[10px] font-mono text-muted-foreground/70">{card.code}</span>
          </div>
          <span className="text-xl font-serif font-semibold tracking-tight text-foreground tabular-nums block">
            {card.value}
          </span>
          <p className="text-[11px] text-muted-foreground truncate mt-0.5 tabular-nums">{card.subtext}</p>
        </div>
      ))}
    </div>
  );
}
