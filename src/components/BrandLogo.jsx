import React, { useState } from 'react';
import { BRAND_CONFIG } from '../config/brand';

/**
 * Official LEO IAS & TNPSC Academy Institutional Brand Lockup.
 * Preserves exact original logo proportions without cropping, distortion, or recolouring.
 */
export function BrandLogo({
  variant = 'light',
  size = 'desktop',
  showTagline = false,
  className = '',
}) {
  const [imgSrc, setImgSrc] = useState(BRAND_CONFIG.logo.localPath);

  const heightClasses = {
    desktop: 'h-[46px] sm:h-[48px]',
    tablet: 'h-[40px] md:h-[44px]',
    mobile: 'h-[34px]',
  };

  const handleError = () => {
    if (imgSrc !== BRAND_CONFIG.logo.remoteFallbackUrl) {
      setImgSrc(BRAND_CONFIG.logo.remoteFallbackUrl);
    }
  };

  const isDark = variant === 'dark';

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <div
        className={`inline-flex items-center justify-center rounded px-1.5 py-1 shrink-0 ${
          isDark
            ? 'bg-[#F8F5ED] border border-[#C28B55]/40'
            : 'bg-[#082B32] border border-[#103E46]/20'
        }`}
      >
        <img
          src={imgSrc}
          alt={BRAND_CONFIG.logo.alt}
          onError={handleError}
          className={`${heightClasses[size] || heightClasses.desktop} w-auto object-contain block`}
          decoding="async"
        />
      </div>
      <div className="min-w-0">
        <span
          className={`font-editorial font-bold tracking-tight block leading-tight text-base sm:text-lg ${
            isDark ? 'text-[#F8F5ED]' : 'text-[#103E46]'
          }`}
        >
          {BRAND_CONFIG.name}
        </span>
        {showTagline && (
          <span
            className={`block text-[11px] font-reference tracking-wider uppercase mt-0.5 ${
              isDark ? 'text-[#C28B55]' : 'text-[#8D592C]'
            }`}
          >
            {BRAND_CONFIG.tagline}
          </span>
        )}
      </div>
    </div>
  );
}

export default BrandLogo;
