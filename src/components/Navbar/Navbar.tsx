import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../../data/navigation';
import { PROFILE } from '../../data/profile';
import { gsap, MOTION, prefersReducedMotion, useGSAP } from '../../animations/gsapSetup';
import { ResumeButton } from '../Buttons/ResumeButton';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const mobileDrawerRef = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !navRef.current) return;
      gsap.from(navRef.current, {
        y: -28,
        opacity: 0,
        duration: MOTION.durationBase,
        ease: MOTION.easeOutExpo,
      });
    },
    { scope: navRef },
  );

  useGSAP(
    () => {
      if (!mobileOpen || prefersReducedMotion() || !mobileDrawerRef.current) return;
      gsap.fromTo(
        mobileDrawerRef.current,
        { opacity: 0, y: -12 },
        { opacity: 1, y: 0, duration: 0.3, ease: MOTION.easeOutSmooth },
      );
    },
    { dependencies: [mobileOpen] },
  );

  return (
    <header
      ref={navRef}
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#171C19]/12 bg-[#FFFFFF]/92 backdrop-blur-md shadow-[0_4px_24px_rgba(23,28,25,0.05)]'
          : 'border-b border-[#171C19]/8 bg-[#F4F0E8]/90 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        {/* Brand Wordmark */}
        <Link
          to="/"
          className="group flex items-center gap-3 focus-visible:rounded-md"
          aria-label={`${PROFILE.name} — Home`}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#171C19] font-heading text-xs font-bold tracking-wider text-[#F4F0E8] transition-colors group-hover:bg-[#E65B32] group-hover:text-[#171C19]">
            {PROFILE.monogram}
          </span>
          <span className="font-heading text-sm font-bold tracking-tight text-[#171C19] sm:text-base">
            {PROFILE.name}
          </span>
        </Link>

        {/* Desktop Links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `nav-link-underline text-sm font-medium tracking-tight transition-colors ${
                  isActive ? 'text-[#171C19] font-semibold' : 'text-[#171C19]/75 hover:text-[#171C19]'
                }`
              }
            >
              {({ isActive }) => (
                <span className="inline-flex items-center gap-1.5" data-active={isActive}>
                  <span>{item.label}</span>
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Resume CTA & Mobile Trigger */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <ResumeButton variant="dark" label="Resume" className="!px-4 !py-2 !text-xs" />
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#171C19]/15 bg-[#FFFFFF] text-[#171C19] transition-colors hover:border-[#171C19] lg:hidden"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Animated Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          ref={mobileDrawerRef}
          className="border-t border-[#171C19]/10 bg-[#F4F0E8] px-5 pb-6 pt-4 lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#171C19] text-[#F4F0E8]'
                      : 'text-[#171C19] hover:bg-[#D9D5CA]/60'
                  }`
                }
              >
                <span>{item.label}</span>
              </NavLink>
            ))}
          </nav>

          <div className="mt-4 border-t border-[#171C19]/10 pt-4 sm:hidden">
            <ResumeButton variant="primary" label="Download Resume" className="w-full" />
          </div>
        </div>
      )}
    </header>
  );
}

