import React from 'react';
import { ArrowUpRight, ArrowRight } from 'lucide-react';

export function PrimaryButton({
  children,
  href,
  onClick,
  variant = 'primary',
  icon = 'upRight',
  type = 'button',
  className = '',
}) {
  const variantClass = {
    primary: 'btn-primary',
    secondary: 'btn-secondary',
    tnpsc: 'btn-tnpsc',
    dark: 'btn-dark-surface',
  }[variant] || 'btn-primary';

  const IconComp = icon === 'right' ? ArrowRight : ArrowUpRight;

  if (href) {
    return (
      <a href={href} onClick={onClick} className={`${variantClass} group ${className}`}>
        <span>{children}</span>
        {icon !== 'none' && (
          <IconComp
            className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            strokeWidth={1.75}
            aria-hidden="true"
          />
        )}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={`${variantClass} group cursor-pointer ${className}`}>
      <span>{children}</span>
      {icon !== 'none' && (
        <IconComp
          className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          strokeWidth={1.75}
          aria-hidden="true"
        />
      )}
    </button>
  );
}

export default PrimaryButton;
