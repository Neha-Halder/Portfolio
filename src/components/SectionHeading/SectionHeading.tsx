interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  dark?: boolean;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  dark = false,
  className = '',
}: SectionHeadingProps) {
  const alignClasses = align === 'center' ? 'text-center mx-auto max-w-3xl' : 'max-w-3xl';
  const titleColor = dark ? 'text-[#F4F0E8]' : 'text-[#171C19]';
  const subColor = dark ? 'text-[#F4F0E8]/75' : 'text-[#171C19]/75';
  const eyebrowColor = dark ? 'text-[#E65B32]' : 'text-[#C2411C]';

  return (
    <div className={`${alignClasses} ${className}`}>
      <p className={`editorial-label mb-3 ${eyebrowColor}`}>{eyebrow}</p>
      <h2
        className={`font-heading text-3xl font-bold leading-[1.08] tracking-tight sm:text-4xl lg:text-5xl ${titleColor}`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-4 text-base leading-relaxed sm:text-lg ${subColor}`}>{subtitle}</p>
      )}
    </div>
  );
}

