import { useRef } from 'react';
import { gsap, MOTION, prefersReducedMotion, useGSAP } from '../../animations/gsapSetup';

interface AnimatedTextProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  scrollTrigger?: boolean;
}

/**
 * Masked editorial reveal that slides text up cleanly from an overflow-hidden clip box.
 */
export function AnimatedText({
  children,
  className = '',
  delay = 0,
  scrollTrigger = true,
}: AnimatedTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !innerRef.current || !containerRef.current) return;

      gsap.from(innerRef.current, {
        yPercent: 105,
        opacity: 0,
        duration: MOTION.durationBase,
        delay,
        ease: MOTION.easeOutExpo,
        scrollTrigger: scrollTrigger
          ? {
              trigger: containerRef.current,
              start: 'top 88%',
              once: true,
            }
          : undefined,
      });
    },
    { scope: containerRef },
  );

  return (
    <div ref={containerRef} className={`overflow-hidden ${className}`}>
      <div ref={innerRef}>{children}</div>
    </div>
  );
}

