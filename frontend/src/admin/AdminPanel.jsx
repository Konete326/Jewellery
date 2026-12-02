import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { AppShell } from '@/components/app-shell'
import { DashboardOverview } from './components/DashboardOverview'
import { OrdersAdminView } from './components/OrdersAdminView'
import { GalleryAdminView } from './components/GalleryAdminView'
import { CategoriesAdminView } from './components/CategoriesAdminView'
import { ProductsAdminView } from './components/ProductsAdminView'
import { InquiriesAdminView } from './components/InquiriesAdminView'
import { UsersAdminView } from './components/UsersAdminView'
import { ReviewsAdminView } from './components/ReviewsAdminView'
import { RatesAdminView } from './components/RatesAdminView'
import { PaymentAccountsAdminView } from './components/PaymentAccountsAdminView'
import { ProfileAdminView } from './components/ProfileAdminView'
import { SuppliersAdminView } from './components/suppliers/SuppliersAdminView'
import { TooltipProvider } from '@/components/ui/tooltip'
import { updatePageSEO } from '@/utils/seo'
import { getAuthUser, logoutUser } from '@/lib/auth'
import { usersApi } from '@/api/users.api'
import { LumaSpin } from '@/components/ui/luma-spin'
import { toast } from 'sonner'

export function AdminPanel() {
  const location = useLocation()
  const navigate = useNavigate()
  const searchParams = new URLSearchParams(location.search)
  const queryTab = searchParams.get('tab')
  const pathTab = location.pathname.replace(/^\/admin\/?/, '').split('/')[0]
  const activeTab = queryTab || pathTab || 'dashboard'
  const [isVerifyingAdmin, setIsVerifyingAdmin] = useState(true)

  useEffect(() => {
    let isMounted = true
    const verifyLiveAdmin = async () => {
      const cached = getAuthUser()
      if (!cached || cached.role !== 'admin') {
        logoutUser()
        navigate('/auth', { replace: true, state: { from: location } })
        return
      }

      try {
        const res = await usersApi.getMe()
        const profile = res?.data || res
        if (!profile || profile.role !== 'admin' || profile.isActive === false) {
          toast.error('Access Denied: Administrator verification failed.')
          logoutUser()
          navigate('/auth', { replace: true, state: { from: location } })
          return
        }
        if (isMounted) setIsVerifyingAdmin(false)
      } catch (err) {
        if (err?.status === 401 || err?.status === 403) {
          toast.error('Session expired or administrative privileges revoked.')
          logoutUser()
          navigate('/auth', { replace: true, state: { from: location } })
          return
        }
        if (isMounted) setIsVerifyingAdmin(false)
      }
    }

    verifyLiveAdmin()
    return () => { isMounted = false }
  }, [location.pathname])

  useEffect(() => {
    updatePageSEO({
      title: 'Admin Atelier Management | Khalil & Sons Jewellers',
      noIndex: true
    });

    const handleReviewEvent = (e) => {
      const data = e.detail;
      if (data) {
        toast.success(`New ${data.rating}★ Appraisal: ${data.pieceTitle || 'Masterpiece'}`, {
          description: `Submitted by ${data.userName || 'Collector'}${data.comment ? `: "${data.comment}"` : ''}`,
          duration: 8000
        });
      }
    };

    const handleStorageEvent = (e) => {
      if (e.key === 'khalil_latest_review_alert' && e.newValue) {
        try {
          const data = JSON.parse(e.newValue);
          toast.success(`New ${data.rating}★ Appraisal: ${data.pieceTitle || 'Masterpiece'}`, {
            description: `Submitted by ${data.userName || 'Collector'}${data.comment ? `: "${data.comment}"` : ''}`,
            duration: 8000
          });
        } catch {}
      }
    };

    window.addEventListener('khalil_review_added', handleReviewEvent);
    window.addEventListener('storage', handleStorageEvent);

    return () => {
      window.removeEventListener('khalil_review_added', handleReviewEvent);
      window.removeEventListener('storage', handleStorageEvent);
    };
  }, []);

  const renderContent = () => {
    switch (activeTab) {
      case 'orders':
        return <OrdersAdminView />
      case 'inquiries':
        return <InquiriesAdminView />
      case 'gallery':
        return <GalleryAdminView />
      case 'categories':
        return <CategoriesAdminView />
      case 'products':
        return <ProductsAdminView />
      case 'reviews':
      case 'appraisals':
        return <ReviewsAdminView />
      case 'rates':
      case 'gold-rates':
        return <RatesAdminView />
      case 'accounts':
      case 'account-balance':
      case 'balance':
      case 'bank-accounts':
      case 'payments':
      case 'payment-accounts':
        return <PaymentAccountsAdminView />
      case 'suppliers':
      case 'supplier':
        return <SuppliersAdminView />
      case 'customers':
      case 'users':
        return <UsersAdminView />
      case 'profile':
      case 'settings':
        return <ProfileAdminView />
      case 'dashboard':
      default:
        return <DashboardOverview />
    }
  }

  if (isVerifyingAdmin) {
    return (
      <div className="min-h-screen w-full flex flex-col items-center justify-center bg-background gap-3">
        <LumaSpin className="size-8 text-foreground" />
        <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
          Verifying Atelier Administrator Privileges...
        </span>
      </div>
    );
  }

  return (
    <TooltipProvider>
      <AppShell>
        {renderContent()}
      </AppShell>
    </TooltipProvider>
  )
}
