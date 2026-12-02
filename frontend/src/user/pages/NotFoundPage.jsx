import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { PhoneCall, ArrowRight } from 'lucide-react';
import { Header } from '@/components/header';
import { Footer } from '@/user/components/Footer';
import { NotFoundPage as NotFoundComponent } from '@/components/ui/not-found-page';
import { updatePageSEO } from '@/utils/seo';

export function NotFoundPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    updatePageSEO({
      title: '404 Page Not Found | Khalil & Sons Jewellers',
      description: 'The requested page could not be located in our catalog. Return to our home page or explore our bridal jewelry collection.',
      keywords: 'khalil and sons 404, page not found, bridal jewellery karachi'
    });
  }, []);

  return (
    <div className="relative min-h-screen bg-[#fcfbfa] text-[#1a1a1a] flex flex-col justify-between selection:bg-[#c5a880]/20 selection:text-[#1a1a1a]">
      <Header />

      <main className="relative z-10 pt-28 md:pt-36 pb-20 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex-1 flex flex-col items-center justify-center">
        <nav className="mb-8 flex items-center gap-2 text-xs font-mono tracking-widest uppercase text-neutral-400">
          <Link to="/" className="hover:text-neutral-900 transition-colors">
            Home
          </Link>
          <span>/</span>
          <span className="text-[#99794d]">404 Not Found</span>
        </nav>

        <div className="w-full bg-white border border-[#e8dfd5] rounded-xl p-6 sm:p-12">
          <NotFoundComponent
            title="404 — Page Not Found"
            description="The page or jewellery item you are looking for is unavailable."
            helperText="It may have been moved or the link may be outdated. Return to our home page or browse our jewellery gallery below."
            backLabel="Return to Home"
            homeHref="/"
            icon={
              <span className="inline-block font-mono text-xs uppercase tracking-[0.25em] text-[#99794d] border-b border-[#d8c8b4] pb-1 mb-2">
                AU · 404
              </span>
            }
            buttonClassName="bg-[#1a1a1a] hover:bg-[#2b2b2b] text-[#fcfbfa] font-sans font-medium min-h-[44px] px-6 py-3 rounded-lg text-xs tracking-widest uppercase border border-neutral-800 transition-colors"
            extraActions={
              <Link
                to="/masterpieces"
                className="inline-flex items-center min-h-[44px] rounded-lg bg-transparent px-6 py-3 font-medium text-[#1a1a1a] text-xs uppercase tracking-widest transition-colors hover:bg-[#f3ede4] border border-[#d8c8b4] cursor-pointer"
              >
                Browse Masterpieces
              </Link>
            }
          />

          <div className="mt-12 pt-8 border-t border-[#f0e8de] grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Link
              to="/rates"
              className="group p-4 rounded-lg bg-[#faf7f2] border border-[#eee4d7] hover:border-[#c5a880] transition-none flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono uppercase tracking-wider text-neutral-500">Sarafa Rates</span>
                <ArrowRight className="w-3.5 h-3.5 text-neutral-400 group-hover:text-neutral-900" />
              </div>
              <p className="text-sm font-medium text-neutral-900">Today Gold & Silver Rates</p>
              <p className="text-xs text-neutral-500 mt-1 font-light">Daily Karachi Sarafa market prices.</p>
            </Link>

            <Link
              to="/reviews"
              className="group p-4 rounded-lg bg-[#faf7f2] border border-[#eee4d7] hover:border-[#c5a880] transition-none flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono uppercase tracking-wider text-neutral-500">Testimonials</span>
                <ArrowRight className="w-3.5 h-3.5 text-neutral-400 group-hover:text-neutral-900" />
              </div>
              <p className="text-sm font-medium text-neutral-900">Customer Reviews</p>
              <p className="text-xs text-neutral-500 mt-1 font-light">Verified reviews from our patrons.</p>
            </Link>

            <Link
              to="/contact"
              className="group p-4 rounded-lg bg-[#faf7f2] border border-[#eee4d7] hover:border-[#c5a880] transition-none flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono uppercase tracking-wider text-neutral-500">Showroom</span>
                <PhoneCall className="w-3.5 h-3.5 text-neutral-400 group-hover:text-neutral-900" />
              </div>
              <p className="text-sm font-medium text-neutral-900">Contact Showroom</p>
              <p className="text-xs text-neutral-500 mt-1 font-light">Murshid Sunaar Tower, Saddar, Karachi.</p>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default NotFoundPage;
