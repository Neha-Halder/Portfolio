import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowRight, Download } from 'lucide-react';
import type { ReactNode } from 'react';

type ButtonVariant = 'primary' | 'dark' | 'outline' | 'ghost';

interface BaseProps {
  children: ReactNode;
  variant?: ButtonVariant;
  icon?: 'arrow' | 'external' | 'download' | 'none';
  className?: string;
}

type LinkButtonProps = BaseProps & {
  to: string;
  href?: never;
  onClick?: never;
};

type AnchorButtonProps = BaseProps & {
  href: string;
  to?: never;
  download?: boolean | string;
  target?: string;
  rel?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
};

type NativeButtonProps = BaseProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    to?: never;
    href?: never;
  };

export type EditorialButtonProps = LinkButtonProps | AnchorButtonProps | NativeButtonProps;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-[#E65B32] text-[#171C19] border border-[#E65B32] hover:bg-[#171C19] hover:text-[#F4F0E8] hover:border-[#171C19]',
  dark:
    'bg-[#171C19] text-[#F4F0E8] border border-[#171C19] hover:bg-[#E65B32] hover:text-[#171C19] hover:border-[#E65B32]',
  outline:
    'bg-transparent text-[#171C19] border border-[#171C19]/30 hover:border-[#171C19] hover:bg-[#171C19] hover:text-[#F4F0E8]',
  ghost:
    'bg-transparent text-[#171C19] border border-transparent hover:text-[#C2411C]',
};

function renderIcon(icon: BaseProps['icon']) {
  if (icon === 'none') return null;
  if (icon === 'external') {
    return (
      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    );
  }
  if (icon === 'download') {
    return (
      <Download className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
    );
  }
  return (
    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
  );
}

export function EditorialButton(props: EditorialButtonProps) {
  const { children, variant = 'dark', icon = 'arrow', className = '' } = props;

  const baseClasses = `group inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3 text-sm font-semibold tracking-wide transition-colors duration-300 cursor-pointer ${VARIANT_CLASSES[variant]} ${className}`;

  if ('to' in props && props.to) {
    return (
      <Link to={props.to} className={baseClasses}>
        <span>{children}</span>
        {renderIcon(icon)}
      </Link>
    );
  }

  if ('href' in props && props.href) {
    const { href, download, target, rel, onClick } = props;
    return (
      <a
        href={href}
        download={download}
        target={target}
        rel={rel}
        onClick={onClick}
        className={baseClasses}
      >
        <span>{children}</span>
        {renderIcon(icon)}
      </a>
    );
  }

  const {
    children: _c,
    variant: _v,
    icon: _i,
    className: _cl,
    ...buttonProps
  } = props as NativeButtonProps;

  return (
    <button className={baseClasses} {...buttonProps}>
      <span>{children}</span>
      {renderIcon(icon)}
    </button>
  );
}

