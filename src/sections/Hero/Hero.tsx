import { useRef } from 'react';
import { ArrowDown, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { EditorialButton } from '../../components/Buttons/EditorialButton';
import { SmartImage } from '../../components/SmartImage/SmartImage';
import { gsap, MOTION, prefersReducedMotion, useGSAP } from '../../animations/gsapSetup';

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const bgTopRef = useRef<HTMLDivElement>(null);
  const bgBottomRef = useRef<HTMLDivElement>(null);
  const portraitWrapRef = useRef<HTMLDivElement>(null);
  const scrollArrowRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !heroRef.current) return;

      const tl = gsap.timeline({ defaults: { ease: MOTION.easeOutExpo } });

      // 1. Center oversized typography clip-path reveal
      tl.fromTo(
        [bgTopRef.current, bgBottomRef.current],
        { clipPath: 'inset(0% 0% 100% 0%)', y: 36, opacity: 0 },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.12,
        },
      )
        // 2. Portrait pops forward in the middle over the typography
        .fromTo(
          portraitWrapRef.current,
          { opacity: 0, scale: 0.92, y: 32 },
          { opacity: 1, scale: 1, y: 0, duration: 0.95 },
          '-=0.55',
        )
        // 3. Explore CTA and right-side contact icons animate into view
        .from(
          '.hero-cta',
          {
            y: 18,
            opacity: 0,
            duration: 0.6,
            stagger: 0.08,
          },
          '-=0.45',
        );

      // 4. Scroll indicator subtle loop
      if (scrollArrowRef.current) {
        gsap.to(scrollArrowRef.current, {
          y: 7,
          duration: 1.1,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }

      // 5. Desktop-only subtle portrait parallax while scrolling
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        if (!portraitWrapRef.current) return;
        gsap.to(portraitWrapRef.current, {
          yPercent: 6,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: heroRef },
  );

  const contactLinks = [
    {
      label: 'LinkedIn',
      href: PROFILE.contact.linkedinUrl,
      icon: Linkedin,
      external: true,
    },
    {
      label: 'GitHub',
      href: PROFILE.contact.githubUrl,
      icon: Github,
      external: true,
    },
    {
      label: 'Email',
      href: `mailto:${PROFILE.contact.email}`,
      icon: Mail,
      external: false,
    },
  ];

  const [firstName = '', ...restNameParts] = PROFILE.hero.backgroundSecondary
    .trim()
    .split(/\s+/);
  const lastName = restNameParts.join(' ');

  return (
    <section
      ref={heroRef}
      aria-label="Hero"
      className="relative flex flex-col justify-between overflow-x-clip border-b border-[#171C19]/10 bg-[#F4F0E8] pt-4 sm:pt-6 lg:min-h-[calc(100vh-4.5rem)]"
    >
      {/* CENTER STAGE */}
      <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col items-center justify-end px-5 sm:px-8 lg:px-10">
        {/* BACKGROUND LAYER (z-10): Deep Centered Typography */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none text-center lg:absolute lg:inset-x-0 lg:top-[44%] lg:z-10 lg:-translate-y-1/2"
        >
          <div
            ref={bgTopRef}
            className="font-display text-[clamp(3.3rem,14.2vw,12.5rem)] leading-[0.86] tracking-[-0.04em] text-[#171C19]/85"
          >
            {PROFILE.hero.backgroundPrimary}
          </div>
          <div
            ref={bgBottomRef}
            className="mt-1 flex flex-wrap items-center justify-center gap-x-4 font-display text-[clamp(2.1rem,7.4vw,6.6rem)] leading-[0.9] tracking-[-0.03em] text-[#C2411C]/90 sm:mt-2 lg:flex-nowrap lg:gap-x-[17.5rem] xl:gap-x-[20.5rem]"
          >
            <span className="lg:translate-x-4">{firstName}</span>
            {lastName && <span className="lg:translate-x-15">{lastName}</span>}
          </div>
        </div>

        {/* FOREGROUND LAYER (z-20): Larger Cutout Portrait Popping Out of the Center */}
        <div className="relative z-20 -mt-6 flex w-full items-end justify-center sm:-mt-10 lg:mt-2">
          <div
            ref={portraitWrapRef}
            className="relative z-20 flex w-full max-w-[370px] items-end justify-center sm:max-w-[470px] lg:max-w-[585px] lg:-translate-x-3"
          >
            <SmartImage
              sources={PROFILE.assets.heroPortraitCandidates}
              alt={`${PROFILE.name} portrait`}
              width={640}
              height={820}
              fetchPriority="high"
              className="relative z-20 h-auto w-full object-contain drop-shadow-[0_24px_40px_rgba(23,28,25,0.22)]"
            />
          </div>
        </div>

        {/* LEFT CTA & RIGHT DIRECT CONTACT ICONS (z-30) */}
        <div className="relative z-30 mt-6 flex w-full flex-col items-center justify-between gap-4 pb-6 sm:flex-row lg:pointer-events-none lg:absolute lg:inset-x-10 lg:bottom-8 lg:mt-0 lg:pb-0">
          {/* Left: Explore My Work */}
          <div className="hero-cta lg:pointer-events-auto">
            <EditorialButton to="/projects" variant="primary" icon="arrow">
              Explore My Work
            </EditorialButton>
          </div>

          {/* Right: LinkedIn, GitHub & Mail Direct Contact */}
          <div
            aria-label="Direct contact links"
            className="hero-cta flex items-center gap-3 lg:pointer-events-auto"
          >
            {contactLinks.map(({ label, href, icon: Icon, external }) => (
              <a
                key={label}
                href={href}
                target={external ? '_blank' : undefined}
                rel={external ? 'noreferrer' : undefined}
                aria-label={label}
                title={label}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#171C19]/25 bg-[#F4F0E8]/90 text-[#171C19] shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#E65B32] hover:bg-[#E65B32] hover:text-[#FFFFFF]"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* BOTTOM INFORMATION BAR */}
      <div className="relative z-30 mx-auto w-full max-w-7xl px-5 pb-6 sm:px-8 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-4 border-t border-[#171C19]/12 pt-5 sm:flex-row sm:items-center">
          <a
            href="#home-intro"
            className="group inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#171C19]/80 transition-colors hover:text-[#C2411C]"
          >
            <span>Scroll Down</span>
            <span
              ref={scrollArrowRef}
              className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#171C19]/20 bg-[#FFFFFF] text-[#171C19] transition-colors group-hover:border-[#E65B32] group-hover:bg-[#E65B32]"
            >
              <ArrowDown className="h-3.5 w-3.5" />
            </span>
          </a>

          <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-[#171C19]/75">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#E65B32]" />
              <span>{PROFILE.location}</span>
            </span>
            <span className="hidden h-3 w-px bg-[#171C19]/20 sm:inline-block" />
            <span>{PROFILE.availability.statusLabel}</span>
          </div>
        </div>
      </div>
    </section>
  );
}