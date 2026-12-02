import { Link } from 'react-router-dom'
import { Plus, ExternalLink, Image as ImageIcon } from 'lucide-react'
import { LumaSpin } from '@/components/ui/luma-spin'

export function RecentGalleryShowcase({ galleryItems = [], loading = false }) {
  const recentPieces = galleryItems.slice(0, 5)

  return (
    <div className="rounded-lg border border-border bg-card p-5">
      <div className="flex items-center justify-between pb-3.5 border-b border-border">
        <div>
          <h3 className="font-semibold text-foreground text-base tracking-tight font-serif">
            Atelier Masterpieces
          </h3>
          <p className="text-xs text-muted-foreground mt-0.5">
            Live gallery catalog
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-muted-foreground tabular-nums">
            {galleryItems.length}
          </span>
          <Link
            to="/admin/gallery"
            className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md bg-primary text-primary-foreground hover:bg-primary/90 transition-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/50"
          >
            <Plus className="size-3.5" />
            <span>Manage Gallery</span>
          </Link>
        </div>
      </div>

      {loading ? (
        <div className="py-10 flex items-center justify-center">
          <LumaSpin variant="amber" size={26} />
        </div>
      ) : galleryItems.length === 0 ? (
        <div className="py-10 flex flex-col items-center justify-center text-center px-4">
          <ImageIcon className="size-5 text-muted-foreground/50 mb-2" />
          <h4 className="text-sm font-medium text-foreground">Gallery is empty</h4>
          <p className="text-xs text-muted-foreground mt-1 max-w-xs">
            No pieces currently published to the gallery.
          </p>
          <Link
            to="/admin/gallery"
            className="mt-3 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md bg-primary text-primary-foreground hover:bg-primary/90 transition-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/50"
          >
            <Plus className="size-3.5" />
            <span>Upload Piece</span>
          </Link>
        </div>
      ) : (
        <div className="mt-2 divide-y divide-border/60">
          {recentPieces.map((item) => (
            <div
              key={item._id}
              className="flex items-center justify-between py-2.5 px-2 -mx-2 rounded-md hover:bg-muted/30 transition-none gap-3"
            >
              <div className="flex items-center gap-3 min-w-0 flex-1">
                <div className="size-10 rounded-md bg-muted overflow-hidden border border-border/60 shrink-0 flex items-center justify-center">
                  {item.imageUrl ? (
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="size-full object-cover"
                    />
                  ) : (
                    <ImageIcon className="size-4 text-muted-foreground/60" />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                    <span className="font-medium text-xs text-foreground leading-snug break-words">
                      {item.title}
                    </span>
                    <span className="text-[10px] font-mono text-muted-foreground shrink-0">
                      {item.category || 'Jewellery'}
                    </span>
                  </div>
                  {item.description && (
                    <p className="text-[11px] text-muted-foreground line-clamp-2 mt-0.5">
                      {item.description}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <Link
                  to={`/masterpieces/${item._id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1.5 text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/50"
                  title="View on Storefront"
                  aria-label={`View ${item.title} on storefront`}
                >
                  <ExternalLink className="size-3.5" />
                </Link>
              </div>
            </div>
          ))}

          {galleryItems.length > 5 && (
            <div className="pt-2.5 text-center">
              <Link
                to="/admin/gallery"
                className="text-xs text-amber-700 dark:text-amber-400 hover:underline font-medium inline-flex items-center gap-1"
              >
                <span>View all {galleryItems.length} masterpieces</span>
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
