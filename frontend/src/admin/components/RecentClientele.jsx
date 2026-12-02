import { Link } from 'react-router-dom'
import { Users, Mail, ArrowRight } from 'lucide-react'
import { LumaSpin } from '@/components/ui/luma-spin'
import { PatronMonogram } from '@/components/ui/PatronMonogram'

export function RecentClientele({ users = [], loading = false }) {
  const recentUsers = users.slice(0, 5)

  return (
    <div className="rounded-lg border border-border bg-card p-5">
      <div className="flex items-center justify-between pb-3.5 border-b border-border">
        <div>
          <h3 className="font-semibold text-foreground text-base tracking-tight font-serif">
            Atelier Clientele
          </h3>
          <p className="text-xs text-muted-foreground mt-0.5">
            Registered patrons and collectors
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-muted-foreground tabular-nums">
            {users.length}
          </span>
          <Link
            to="/admin/customers"
            className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-md border border-border bg-background hover:bg-muted text-foreground transition-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/50"
          >
            <span>Directory</span>
            <ArrowRight className="size-3" />
          </Link>
        </div>
      </div>

      {loading ? (
        <div className="py-10 flex items-center justify-center">
          <LumaSpin variant="amber" size={26} />
        </div>
      ) : users.length === 0 ? (
        <div className="py-10 flex flex-col items-center justify-center text-center px-4">
          <Users className="size-5 text-muted-foreground/50 mb-2" />
          <h4 className="text-sm font-medium text-foreground">No patrons registered</h4>
          <p className="text-xs text-muted-foreground mt-1 max-w-xs">
            Registered client accounts will appear here.
          </p>
        </div>
      ) : (
        <div className="mt-2 divide-y divide-border/60">
          {recentUsers.map((client) => {
            const isGoogle = client.authProvider === 'google'
            const isAdmin = client.role === 'admin'

            return (
              <div
                key={client._id || client.email}
                className="flex items-center justify-between py-2.5 px-2 -mx-2 rounded-md hover:bg-muted/30 transition-none gap-3"
              >
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  <div title={client.name}>
                    <PatronMonogram name={client.name} size="size-8" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="font-medium text-xs text-foreground break-words" title={client.name}>
                        {client.name || 'Anonymous Collector'}
                      </span>
                      {isAdmin && (
                        <span className="text-[10px] px-1.5 py-0.2 rounded bg-amber-500/10 text-amber-800 dark:text-amber-300 border border-amber-500/25 font-mono shrink-0">
                          Admin
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-muted-foreground break-all" title={client.email}>
                      {client.email}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  {isGoogle ? (
                    <span className="inline-flex items-center gap-1 text-[10px] font-mono text-muted-foreground">
                      Google
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[10px] font-mono text-muted-foreground">
                      <Mail className="size-2.5" />
                      Email
                    </span>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
