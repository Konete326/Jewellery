import React, { useState, useEffect } from 'react';
import { Star, RefreshCw, MessageSquare } from 'lucide-react';
import { galleryApi } from '@/api/galleryApi';
import { Button } from '@/components/ui/button';
import { PatronMonogram } from '@/components/ui/PatronMonogram';

export function AdminReviewsList() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadReviews = async () => {
    setLoading(true);
    try {
      const res = await galleryApi.getRecentReviews(20);
      if (res?.data) {
        setReviews(res.data);
      }
    } catch {
      setReviews([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadReviews();

    const handleNewReview = () => loadReviews();
    window.addEventListener('khalil_review_added', handleNewReview);
    return () => window.removeEventListener('khalil_review_added', handleNewReview);
  }, []);

  return (
    <div className="rounded-lg border border-border bg-card p-5 space-y-4">
      <div className="flex items-center justify-between border-b border-border pb-3">
        <div>
          <h3 className="font-serif text-base font-semibold text-foreground">
            Patron Appraisals
          </h3>
          <p className="text-xs text-muted-foreground mt-0.5">
            Recent client ratings and reviews
          </p>
        </div>
        <Button
          onClick={loadReviews}
          variant="outline"
          size="sm"
          className="text-xs gap-1.5 cursor-pointer"
        >
          <RefreshCw className={`size-3.5 ${loading ? 'animate-spin' : ''}`} />
          <span>Refresh</span>
        </Button>
      </div>

      {loading ? (
        <div className="py-10 text-center text-xs text-muted-foreground">
          Loading appraisals...
        </div>
      ) : reviews.length === 0 ? (
        <div className="py-10 text-center flex flex-col items-center justify-center space-y-2">
          <MessageSquare className="size-5 text-muted-foreground/50" />
          <p className="text-xs text-muted-foreground">No appraisals recorded yet</p>
        </div>
      ) : (
        <div className="divide-y divide-border/60">
          {reviews.map((rev, idx) => {
            const rating = Number(rev.rating) || 5;

            return (
              <div
                key={rev._id || idx}
                className="py-3 px-2 -mx-2 rounded-md hover:bg-muted/30 transition-none flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  {rev.masterpieceImage && (
                    <img
                      src={rev.masterpieceImage}
                      alt={rev.masterpieceTitle}
                      className="size-10 rounded-md object-cover border border-border shrink-0"
                    />
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-medium text-xs text-foreground leading-snug break-words">
                        {rev.masterpieceTitle || 'Masterpiece'}
                      </span>
                      <div className="flex items-center gap-0.5 shrink-0">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star
                            key={s}
                            className={`size-3 ${
                              s <= rating
                                ? 'fill-amber-500 text-amber-500'
                                : 'text-neutral-300'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                      <PatronMonogram name={rev.userName} size="size-5" className="text-[10px]" />
                      <p className="text-[11px] text-muted-foreground truncate">
                        By <span className="text-foreground font-medium">{rev.userName}</span> ({rev.userEmail || 'In-store patron'})
                      </p>
                    </div>
                    {rev.comment && (
                      <p className="text-xs text-foreground/80 italic mt-1 line-clamp-2">
                        "{rev.comment}"
                      </p>
                    )}
                  </div>
                </div>

                <div className="text-[11px] font-mono text-muted-foreground shrink-0 text-right tabular-nums">
                  <span className="block text-[10px] uppercase tracking-wider text-amber-700 dark:text-amber-400 mb-0.5">
                    Verified
                  </span>
                  <span>
                    {rev.createdAt
                      ? new Date(rev.createdAt).toLocaleDateString()
                      : 'Recent'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
