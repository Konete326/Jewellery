import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

export function AdminMetrics({
  products = [],
  categories = [],
  rates = null,
  inquiries = [],
  orders = [],
  users = [],
  loading = false
}) {
  const totalProducts = products.length
  const publishedProducts = products.filter((p) => p.isPublished).length
  const unpublishedProducts = totalProducts - publishedProducts

  const totalCategories = categories.length
  const activeCategories = categories.filter((c) => c.isActive !== false).length

  const gold24kTola = rates?.gold?.['24K']?.tola || 419000
  const gold22kGram = rates?.gold?.['22K']?.gram || Math.round((gold24kTola / 11.6638) * (22 / 24))
  const marketStatus = rates?.marketStatus || 'Open'

  const pendingInquiries = inquiries.filter(
    (i) => (i.status || 'Pending').toLowerCase() === 'pending'
  ).length
  const totalInquiries = inquiries.length

  const pendingOrders = orders.filter((o) => {
    const s = (o.orderStatus || 'Pending').toLowerCase()
    return s === 'pending' || s === 'received' || s === 'processing'
  }).length
  const totalOrders = orders.length

  const totalCustomers = users.length
  const adminUsersCount = users.filter((u) => u.role === 'admin').length
  const patronUsersCount = totalCustomers - adminUsersCount

  const formatPKR = (val) => {
    return new Intl.NumberFormat('en-PK', {
      maximumFractionDigits: 0
    }).format(val || 0)
  }

  const metricCards = [
    {
      title: 'Jewellery Products',
      hallmark: 'AU · 916.6',
      value: loading ? '—' : `${totalProducts}`,
      primaryLabel: 'Catalog Items',
      breakdown: loading ? 'Loading...' : `${publishedProducts} Published · ${unpublishedProducts} Hidden`,
      shortcutText: 'Manage Products',
      link: '/admin/products'
    },
    {
      title: 'Atelier Categories',
      hallmark: 'COLLECTIONS',
      value: loading ? '—' : `${totalCategories}`,
      primaryLabel: 'Active Collections',
      breakdown: loading ? 'Loading...' : `${activeCategories} Live on Storefront`,
      shortcutText: 'Manage Categories',
      link: '/admin/categories'
    },
    {
      title: 'Current Gold Rates',
      hallmark: 'AU · 999.0',
      value: loading ? '—' : `Rs. ${formatPKR(gold24kTola)}`,
      primaryLabel: '24K Sarafa Tola',
      breakdown: loading ? 'Loading...' : `22K: Rs. ${formatPKR(gold22kGram)}/g · ${marketStatus}`,
      shortcutText: 'Sarafa Bullion Board',
      link: '/admin/rates'
    },
    {
      title: 'Pending Inquiries',
      hallmark: 'BESPOKE',
      value: loading ? '—' : `${pendingInquiries}`,
      primaryLabel: 'Awaiting Response',
      breakdown: loading ? 'Loading...' : `${totalInquiries} Total consultations`,
      shortcutText: 'Respond Inquiries',
      link: '/admin/inquiries'
    },
    {
      title: 'Pending Orders',
      hallmark: 'ORDERS',
      value: loading ? '—' : `${pendingOrders}`,
      primaryLabel: 'In Handcraft / Review',
      breakdown: loading ? 'Loading...' : `${totalOrders} Total registered`,
      shortcutText: 'Process Orders',
      link: '/admin/orders'
    },
    {
      title: 'Registered Clientele',
      hallmark: 'CLIENTELE',
      value: loading ? '—' : `${totalCustomers}`,
      primaryLabel: 'Patrons & Collectors',
      breakdown: loading ? 'Loading...' : `${patronUsersCount} Patrons · ${adminUsersCount} Admins`,
      shortcutText: 'Clientele Directory',
      link: '/admin/customers'
    }
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
      {metricCards.map((card) => (
        <Link
          key={card.title}
          to={card.link}
          className="group rounded-lg border border-border bg-card p-4 sm:p-5 hover:border-foreground/30 transition-none flex flex-col justify-between cursor-pointer"
        >
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground font-medium">
                {card.title}
              </span>
              <span className="text-[10px] font-mono tracking-wider text-muted-foreground">
                {card.hallmark}
              </span>
            </div>

            <div className="mt-3">
              <div className="text-2xl sm:text-3xl font-serif font-semibold tracking-tight text-foreground tabular-nums break-words">
                {card.value}
              </div>
              <div className="text-xs text-muted-foreground mt-0.5">
                {card.primaryLabel}
              </div>
            </div>

            <div className="mt-2.5 text-[11px] text-muted-foreground border-t border-border/60 pt-2 leading-snug tabular-nums">
              {card.breakdown}
            </div>
          </div>

          <div className="mt-3 pt-2.5 border-t border-border/60 flex items-center justify-between text-xs font-medium text-muted-foreground group-hover:text-foreground">
            <span className="text-[11px] tracking-tight">{card.shortcutText}</span>
            <ArrowUpRight className="size-3.5" />
          </div>
        </Link>
      ))}
    </div>
  )
}
