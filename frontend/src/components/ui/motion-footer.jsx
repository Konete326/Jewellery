"use client";

import React, { useEffect, useRef, forwardRef } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";
import { ArrowUp, Calendar, Phone, MapPin } from "lucide-react";
import { isAdmin } from "@/lib/auth";
import { LuxuryButton } from "@/user/components/LuxuryButton";
import { STORE_INFO } from "@/constants/storeInfo";
import { InstagramIcon, FacebookIcon, WhatsAppIcon } from "@/components/ui/social-icons";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const STYLES = `
@keyframes footer-scroll-marquee {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}

.animate-footer-scroll-marquee {
  animation: footer-scroll-marquee 35s linear infinite;
}

.footer-giant-bg-text {
  font-size: clamp(2rem, 7.6vw, 7.5rem);
  line-height: 1;
  font-weight: 800;
  letter-spacing: 0.12em;
  color: transparent;
  -webkit-text-stroke: 1px color-mix(in oklch, var(--foreground) 8%, transparent);
  background: linear-gradient(180deg, color-mix(in oklch, var(--foreground) 12%, transparent) 0%, transparent 85%);
  -webkit-background-clip: text;
  background-clip: text;
  white-space: nowrap;
}
`;

export const MagneticButton = forwardRef(
  ({ className, children, as: Component = "button", ...props }, forwardedRef) => {
    const localRef = useRef(null);

    useEffect(() => {
      if (typeof window === "undefined") return;
      const element = localRef.current;
      if (!element) return;

      const ctx = gsap.context(() => {
        const handleMouseMove = (e) => {
          const rect = element.getBoundingClientRect();
          const h = rect.width / 2;
          const w = rect.height / 2;
          const x = e.clientX - rect.left - h;
          const y = e.clientY - rect.top - w;

          gsap.to(element, {
            x: x * 0.25,
            y: y * 0.25,
            rotationX: -y * 0.08,
            rotationY: x * 0.08,
            scale: 1.02,
            ease: "power2.out",
            duration: 0.35,
          });
        };

        const handleMouseLeave = () => {
          gsap.to(element, {
            x: 0,
            y: 0,
            rotationX: 0,
            rotationY: 0,
            scale: 1,
            ease: "elastic.out(1, 0.4)",
            duration: 0.8,
          });
        };

        element.addEventListener("mousemove", handleMouseMove);
        element.addEventListener("mouseleave", handleMouseLeave);

        return () => {
          element.removeEventListener("mousemove", handleMouseMove);
          element.removeEventListener("mouseleave", handleMouseLeave);
        };
      }, element);

      return () => ctx.revert();
    }, []);

    return (
      <Component
        ref={(node) => {
          localRef.current = node;
          if (typeof forwardedRef === "function") forwardedRef(node);
          else if (forwardedRef) forwardedRef.current = node;
        }}
        className={cn("cursor-pointer", className)}
        {...props}
      >
        {children}
      </Component>
    );
  }
);
MagneticButton.displayName = "MagneticButton";

const MarqueeItem = () => (
  <div className="flex items-center space-x-10 px-6">
    <span>Fine Gold Jewellery & Goldsmithing</span> <span className="text-amber-500">✦</span>
    <span>Certified 22K (.916) Pure Gold</span> <span className="text-amber-500">✦</span>
    <span>Custom Bridal Jewellery</span> <span className="text-amber-500">✦</span>
    <span>Murshid Sunaar Tower, Saddar, Karachi</span> <span className="text-amber-500">✦</span>
    <span>Master Goldsmithing Since 1992</span> <span className="text-amber-500">✦</span>
  </div>
);

export function CinematicFooter() {
  const wrapperRef = useRef(null);
  const giantTextRef = useRef(null);
  const headingRef = useRef(null);
  const linksRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!wrapperRef.current) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      gsap.fromTo(
        giantTextRef.current,
        { y: "6vh", scale: 0.92, opacity: 0, xPercent: -50 },
        {
          y: "0vh",
          scale: 1,
          opacity: 1,
          xPercent: -50,
          ease: "power1.out",
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: "top 80%",
            end: "bottom bottom",
            scrub: 1,
          },
        }
      );

      gsap.fromTo(
        [headingRef.current, linksRef.current],
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: "top 40%",
            end: "bottom bottom",
            scrub: 1,
          },
        }
      );
    });

    mm.add("(max-width: 767px)", () => {
      gsap.set([headingRef.current, linksRef.current], {
        opacity: 1,
        y: 0,
        clearProps: "all",
      });
      gsap.set(giantTextRef.current, {
        opacity: 0.08,
        y: 0,
        scale: 1,
        xPercent: -50,
        clearProps: "transform",
      });
    });

    return () => mm.revert();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: STYLES }} />
      
      <div
        ref={wrapperRef}
        className="relative w-full overflow-x-hidden h-auto md:h-screen md:[clip-path:polygon(0%_0,100%_0%,100%_100%,0_100%)]"
      >
        <footer className="relative md:fixed md:bottom-0 md:left-0 flex min-h-screen md:h-screen w-full flex-col justify-between overflow-visible md:overflow-hidden bg-background text-foreground pt-8 md:pt-0 pb-6 md:pb-0 border-t border-border">
          <div
            ref={giantTextRef}
            className="footer-giant-bg-text absolute bottom-20 md:bottom-28 left-1/2 z-0 pointer-events-none select-none font-serif text-center w-full max-w-full px-4"
          >
            KHALIL & SONS
          </div>

          <div className="relative md:absolute top-0 md:top-10 left-0 w-full overflow-hidden border-y border-border/60 bg-background/80 py-2.5 md:py-3 z-10 mb-6 md:mb-0">
            <div className="flex w-max animate-footer-scroll-marquee text-xs md:text-sm font-medium tracking-[0.25em] text-muted-foreground uppercase">
              <MarqueeItem />
              <MarqueeItem />
            </div>
          </div>

          <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-4 sm:px-6 md:mt-16 w-full max-w-5xl mx-auto text-center">
            <span className="text-[11px] sm:text-xs font-mono uppercase tracking-[0.25em] sm:tracking-[0.3em] text-muted-foreground mb-2 sm:mb-3 block font-medium">
              Khalil & Sons • Handcrafted Fine Jewellery
            </span>
            <h2
              ref={headingRef}
              className="text-3xl sm:text-5xl md:text-7xl font-light font-headline text-foreground tracking-tight mb-3 md:mb-4"
            >
              The Art of <span className="serif-italic">Handcrafted</span> Gold
            </h2>
            <p className="text-xs md:text-base text-muted-foreground max-w-lg mb-6 md:mb-8 leading-relaxed font-light">
              Fine gold jewellery since 1992 in Saddar, Karachi. Certified 22K and 24K gold bridal sets, rings, and polki jewellery.
            </p>

            <div ref={linksRef} className="flex flex-col items-center gap-5 w-full">
              <div className="flex flex-wrap justify-center gap-4 w-full">
                <LuxuryButton
                  as={Link}
                  to="/masterpieces"
                  variant="gold"
                >
                  Explore Masterpieces
                </LuxuryButton>
                
                <LuxuryButton
                  as={Link}
                  to="/contact"
                  variant="gold"
                >
                  <Calendar size={14} className="text-amber-200 inline-block" />
                  Visit Showroom
                </LuxuryButton>
              </div>

              <div className="flex flex-wrap justify-center gap-2 md:gap-3 w-full mt-2">
                <MagneticButton
                  as={Link}
                  to="/"
                  onClick={() => window.scrollTo({ top: 0, left: 0, behavior: 'instant' })}
                  className="border border-border/80 bg-background text-foreground px-4 py-2.5 text-xs tracking-widest uppercase hover:bg-foreground hover:text-background transition-colors font-medium cursor-pointer"
                >
                  Home
                </MagneticButton>
                <MagneticButton
                  as={Link}
                  to="/shop"
                  onClick={() => window.scrollTo({ top: 0, left: 0, behavior: 'instant' })}
                  className="border border-border/80 bg-background text-foreground px-4 py-2.5 text-xs tracking-widest uppercase hover:bg-foreground hover:text-background transition-colors font-medium cursor-pointer"
                >
                  Shop
                </MagneticButton>
                <MagneticButton
                  as={Link}
                  to="/masterpieces"
                  onClick={() => window.scrollTo({ top: 0, left: 0, behavior: 'instant' })}
                  className="border border-border/80 bg-background text-foreground px-4 py-2.5 text-xs tracking-widest uppercase hover:bg-foreground hover:text-background transition-colors font-medium cursor-pointer"
                >
                  Masterpieces
                </MagneticButton>
                <MagneticButton
                  as={Link}
                  to="/about"
                  onClick={() => window.scrollTo({ top: 0, left: 0, behavior: 'instant' })}
                  className="border border-border/80 bg-background text-foreground px-4 py-2.5 text-xs tracking-widest uppercase hover:bg-foreground hover:text-background transition-colors font-medium cursor-pointer"
                >
                  About Us
                </MagneticButton>
                <MagneticButton
                  as={Link}
                  to="/rates"
                  onClick={() => window.scrollTo({ top: 0, left: 0, behavior: 'instant' })}
                  className="border border-border/80 bg-background text-foreground px-4 py-2.5 text-xs tracking-widest uppercase hover:bg-foreground hover:text-background transition-colors font-medium cursor-pointer"
                >
                  Live Rates
                </MagneticButton>
                <MagneticButton
                  as={Link}
                  to="/reviews"
                  onClick={() => window.scrollTo({ top: 0, left: 0, behavior: 'instant' })}
                  className="border border-border/80 bg-background text-foreground px-4 py-2.5 text-xs tracking-widest uppercase hover:bg-foreground hover:text-background transition-colors font-medium cursor-pointer"
                >
                  Customer Reviews
                </MagneticButton>
                <MagneticButton
                  as={Link}
                  to="/track-order"
                  onClick={() => window.scrollTo({ top: 0, left: 0, behavior: 'instant' })}
                  className="border border-border/80 bg-background text-foreground px-4 py-2.5 text-xs tracking-widest uppercase hover:bg-foreground hover:text-background transition-colors font-medium cursor-pointer"
                >
                  Track Order
                </MagneticButton>
                <MagneticButton
                  as={Link}
                  to="/contact"
                  onClick={() => window.scrollTo({ top: 0, left: 0, behavior: 'instant' })}
                  className="border border-border/80 bg-background text-foreground px-4 py-2.5 text-xs tracking-widest uppercase hover:bg-foreground hover:text-background transition-colors font-medium cursor-pointer"
                >
                  Contact
                </MagneticButton>
                <MagneticButton
                  as={Link}
                  to="/auth"
                  onClick={() => window.scrollTo({ top: 0, left: 0, behavior: 'instant' })}
                  className="border border-border/80 bg-background text-foreground px-4 py-2.5 text-xs tracking-widest uppercase hover:bg-foreground hover:text-background transition-colors font-medium cursor-pointer"
                >
                  Sign In
                </MagneticButton>
                {isAdmin() && (
                  <MagneticButton
                    as={Link}
                    to="/admin"
                    onClick={() => window.scrollTo({ top: 0, left: 0, behavior: 'instant' })}
                    className="border border-border/80 bg-muted text-foreground px-4 py-2.5 text-xs tracking-widest uppercase hover:bg-foreground hover:text-background transition-colors font-semibold cursor-pointer"
                  >
                    Admin Suite →
                  </MagneticButton>
                )}
              </div>

              <div className="flex flex-wrap justify-center items-center gap-2.5 pt-2">
                <a
                  href={STORE_INFO.whatsapp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-mono tracking-wider text-muted-foreground hover:text-foreground transition-colors px-3.5 py-2 rounded-md border border-border/80 hover:border-foreground/30 bg-background"
                >
                  <WhatsAppIcon className="size-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span>{STORE_INFO.phone.mobile}</span>
                </a>
                <a
                  href={`tel:${STORE_INFO.phone.landline}`}
                  className="inline-flex items-center gap-2 text-xs font-mono tracking-wider text-muted-foreground hover:text-foreground transition-colors px-3.5 py-2 rounded-md border border-border/80 hover:border-foreground/30 bg-background"
                >
                  <Phone className="size-3.5 text-neutral-600 dark:text-neutral-300" />
                  <span>{STORE_INFO.phone.landlineFormatted}</span>
                </a>
                <a
                  href={STORE_INFO.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-mono tracking-wider text-muted-foreground hover:text-foreground transition-colors px-3.5 py-2 rounded-md border border-border/80 hover:border-foreground/30 bg-background"
                >
                  <InstagramIcon className="size-3.5 text-neutral-600 dark:text-neutral-300" />
                  <span>Instagram</span>
                </a>
                <a
                  href={STORE_INFO.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-mono tracking-wider text-muted-foreground hover:text-foreground transition-colors px-3.5 py-2 rounded-md border border-border/80 hover:border-foreground/30 bg-background"
                >
                  <FacebookIcon className="size-3.5 text-neutral-600 dark:text-neutral-300" />
                  <span>Facebook</span>
                </a>
                <a
                  href={STORE_INFO.social.googleMapsDirections}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-mono tracking-wider text-muted-foreground hover:text-foreground transition-colors px-3.5 py-2 rounded-md border border-border/80 hover:border-foreground/30 bg-background"
                >
                  <MapPin className="size-3.5 text-neutral-600 dark:text-neutral-300" />
                  <span>Saddar, Karachi (5.0 ★)</span>
                </a>
              </div>
            </div>
          </div>

          <div className="relative z-20 w-full mt-8 md:mt-0 py-6 px-4 sm:px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-4 border-t border-border/40 bg-background">
            <div className="text-muted-foreground text-[10px] md:text-xs font-medium tracking-widest uppercase order-2 md:order-1 font-mono text-center md:text-left">
              © 2026 Khalil & Sons Jewellers • Saddar, Karachi. All rights reserved.
            </div>

            <div className="border border-border bg-background px-4 py-2 flex items-center gap-2 order-1 md:order-2 cursor-default">
              <span className="text-muted-foreground text-[10px] md:text-xs font-medium uppercase tracking-widest">Crafted by</span>
              <span className="text-foreground font-semibold text-xs tracking-wider">elitedevagency</span>
            </div>

            <MagneticButton
              as="button"
              onClick={scrollToTop}
              className="size-10 border border-border bg-background hover:bg-foreground hover:text-background flex items-center justify-center transition-colors text-foreground group order-3 cursor-pointer"
              aria-label="Scroll to top"
            >
              <ArrowUp className="size-4 transform group-hover:-translate-y-0.5 transition-transform duration-200" />
            </MagneticButton>
          </div>
        </footer>
      </div>
    </>
  );
}
