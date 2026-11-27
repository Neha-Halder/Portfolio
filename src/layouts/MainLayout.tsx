import { useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { Navbar } from '../components/Navbar/Navbar';
import { Footer } from '../components/Footer/Footer';
import { useSmoothScroll } from '../hooks/useSmoothScroll';
import { gsap, MOTION, prefersReducedMotion, useGSAP } from '../animations/gsapSetup';

interface MainLayoutProps {
  children: React.ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  useSmoothScroll();
  const { pathname } = useLocation();
  const mainRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !mainRef.current) return;
      gsap.fromTo(
        mainRef.current,
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: MOTION.durationFast, ease: MOTION.easeOutSmooth },
      );
    },
    { dependencies: [pathname] },
  );

  return (
    <div className="flex min-h-screen flex-col bg-[#F4F0E8] text-[#171C19]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-[#171C19] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#F4F0E8]"
      >
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" ref={mainRef} className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
}

