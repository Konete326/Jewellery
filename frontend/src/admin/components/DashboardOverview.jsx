import React, { useState, useEffect, useCallback } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  RefreshCw,
  ShoppingBag,
  Layers,
  Scale,
  PackageCheck,
  MessageSquare,
  Users
} from 'lucide-react'
import { AdminMetrics } from './AdminMetrics'
import { RecentActivitiesList } from './RecentActivitiesList'
import { RecentOrdersCard } from './RecentOrdersCard'
import { AtelierInquiries } from './AtelierInquiries'
import { RecentClientele } from './RecentClientele'
import { AdminReviewsList } from './AdminReviewsList'
import { fetchProducts } from '@/api/productApi'
import { fetchCategories } from '@/api/categoryApi'
import { ratesApi } from '@/api/ratesApi'
import { fetchInquiries } from '@/api/inquiryApi'
import { fetchOrders } from '@/api/orderApi'
import { usersApi } from '@/api/users.api'
import { galleryApi } from '@/api/galleryApi'
import { toast } from 'sonner'

export function DashboardOverview() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [rates, setRates] = useState(null)
  const [inquiries, setInquiries] = useState([])
  const [orders, setOrders] = useState([])
  const [users, setUsers] = useState([])
  const [reviews, setReviews] = useState([])
  const [loading, setLoading] = useState(true)

  const loadAllDashboardData = useCallback(async (silent = false) => {
    if (!silent) setLoading(true)
    try {
      const [
        prodRes,
        catRes,
        ratesRes,
        inqRes,
        ordersRes,
        usersRes,
        revRes
      ] = await Promise.allSettled([
        fetchProducts({ limit: 100 }),
        fetchCategories(),
        ratesApi.getRates(),
        fetchInquiries({ limit: 50 }),
        fetchOrders({ limit: 50 }),
        usersApi.getAll(),
        galleryApi.getRecentReviews(10)
      ])

      if (prodRes.status === 'fulfilled') {
        const pList = prodRes.value?.data?.items || prodRes.value?.data || []
        setProducts(Array.isArray(pList) ? pList : [])
      }

      if (catRes.status === 'fulfilled') {
        const cList = catRes.value?.data || []
        setCategories(Array.isArray(cList) ? cList : [])
      }

      if (ratesRes.status === 'fulfilled') {
        setRates(ratesRes.value?.data || null)
      }

      if (inqRes.status === 'fulfilled') {
        const iList = inqRes.value?.data?.items || inqRes.value?.data || []
        setInquiries(Array.isArray(iList) ? iList : [])
      }

      if (ordersRes.status === 'fulfilled') {
        const oList = ordersRes.value?.data?.items || ordersRes.value?.data || []
        setOrders(Array.isArray(oList) ? oList : [])
      }

      if (usersRes.status === 'fulfilled') {
        const uList = usersRes.value?.data || []
        setUsers(Array.isArray(uList) ? uList : [])
      }

      if (revRes.status === 'fulfilled') {
        const rList = revRes.value?.data || []
        setReviews(Array.isArray(rList) ? rList : [])
      }
    } catch {
      toast.error('Unable to synchronize atelier dashboard')
    } finally {
      if (!silent) setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadAllDashboardData()
  }, [loadAllDashboardData])

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 pb-4 border-b border-border">
        <div>
          <span className="text-[10px] uppercase font-mono tracking-widest text-muted-foreground block mb-1">
            Karachi Sarafa Atelier
          </span>
          <h2 className="text-xl sm:text-2xl font-serif font-semibold tracking-tight text-foreground">
            Atelier Overview
          </h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            Live catalog, Sarafa bullion board, orders, and client inquiries.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => loadAllDashboardData(false)}
            disabled={loading}
            className="inline-flex items-center gap-1.5 h-8 px-3 text-xs font-medium rounded-md border border-border bg-background hover:bg-muted text-foreground transition-none disabled:opacity-50 cursor-pointer"
          >
            <RefreshCw className={`size-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Sync All</span>
          </button>
          <Link
            to="/"
            target="_blank"
            className="inline-flex items-center gap-1.5 h-8 px-3 text-xs font-medium rounded-md border border-border bg-background hover:bg-muted text-foreground transition-none"
          >
            <span>Storefront</span>
            <ArrowRight className="size-3.5" />
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
        <Link
          to="/admin/products"
          className="flex items-center gap-2 px-3 py-2.5 rounded-lg border border-border bg-card hover:border-foreground/30 hover:bg-muted/30 transition-none text-xs font-medium text-foreground group"
        >
          <ShoppingBag className="size-3.5 text-muted-foreground group-hover:text-foreground shrink-0" />
          <span className="truncate">Products</span>
          <ArrowRight className="size-3 text-muted-foreground ml-auto opacity-0 group-hover:opacity-100" />
        </Link>

        <Link
          to="/admin/categories"
          className="flex items-center gap-2 px-3 py-2.5 rounded-lg border border-border bg-card hover:border-foreground/30 hover:bg-muted/30 transition-none text-xs font-medium text-foreground group"
        >
          <Layers className="size-3.5 text-muted-foreground group-hover:text-foreground shrink-0" />
          <span className="truncate">Categories</span>
          <ArrowRight className="size-3 text-muted-foreground ml-auto opacity-0 group-hover:opacity-100" />
        </Link>

        <Link
          to="/admin/rates"
          className="flex items-center gap-2 px-3 py-2.5 rounded-lg border border-border bg-card hover:border-foreground/30 hover:bg-muted/30 transition-none text-xs font-medium text-foreground group"
        >
          <Scale className="size-3.5 text-muted-foreground group-hover:text-foreground shrink-0" />
          <span className="truncate">Gold Rates</span>
          <ArrowRight className="size-3 text-muted-foreground ml-auto opacity-0 group-hover:opacity-100" />
        </Link>

        <Link
          to="/admin/orders"
          className="flex items-center gap-2 px-3 py-2.5 rounded-lg border border-border bg-card hover:border-foreground/30 hover:bg-muted/30 transition-none text-xs font-medium text-foreground group"
        >
          <PackageCheck className="size-3.5 text-muted-foreground group-hover:text-foreground shrink-0" />
          <span className="truncate">Orders</span>
          <ArrowRight className="size-3 text-muted-foreground ml-auto opacity-0 group-hover:opacity-100" />
        </Link>

        <Link
          to="/admin/inquiries"
          className="flex items-center gap-2 px-3 py-2.5 rounded-lg border border-border bg-card hover:border-foreground/30 hover:bg-muted/30 transition-none text-xs font-medium text-foreground group"
        >
          <MessageSquare className="size-3.5 text-muted-foreground group-hover:text-foreground shrink-0" />
          <span className="truncate">Inquiries</span>
          <ArrowRight className="size-3 text-muted-foreground ml-auto opacity-0 group-hover:opacity-100" />
        </Link>

        <Link
          to="/admin/customers"
          className="flex items-center gap-2 px-3 py-2.5 rounded-lg border border-border bg-card hover:border-foreground/30 hover:bg-muted/30 transition-none text-xs font-medium text-foreground group"
        >
          <Users className="size-3.5 text-muted-foreground group-hover:text-foreground shrink-0" />
          <span className="truncate">Clientele</span>
          <ArrowRight className="size-3 text-muted-foreground ml-auto opacity-0 group-hover:opacity-100" />
        </Link>
      </div>

      <AdminMetrics
        products={products}
        categories={categories}
        rates={rates}
        inquiries={inquiries}
        orders={orders}
        users={users}
        loading={loading}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <RecentActivitiesList
            orders={orders}
            inquiries={inquiries}
            products={products}
            reviews={reviews}
            loading={loading}
          />
          <AtelierInquiries
            inquiries={inquiries}
            loading={loading}
            onRefresh={() => loadAllDashboardData(true)}
          />
        </div>

        <div className="space-y-6">
          <RecentOrdersCard
            orders={orders}
            loading={loading}
          />
          <RecentClientele
            users={users}
            loading={loading}
          />
        </div>
      </div>

      <AdminReviewsList />
    </div>
  )
}
