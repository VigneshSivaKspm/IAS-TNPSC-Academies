import React from 'react';
import { Info } from 'lucide-react';

export function DemoNotice({ children, variant = 'light', className = '' }) {
  const styles =
    variant === 'dark'
      ? 'bg-[#082B32]/80 border-[#C28B55]/40 text-[#F1E3D2]'
      : 'bg-[#F2EDE2] border-[#D8D9D0] text-[#303B3D]';

  return (
    <aside
      className={`rounded border px-4 py-3 text-xs sm:text-[13px] leading-relaxed flex items-start gap-2.5 ${styles} ${className}`}
      role="note"
      aria-label="Demonstration notice"
    >
      <Info
        className={`w-4 h-4 shrink-0 mt-0.5 ${
          variant === 'dark' ? 'text-[#C28B55]' : 'text-[#8D592C]'
        }`}
        strokeWidth={1.75}
        aria-hidden="true"
      />
      <p className="m-0">{children}</p>
    </aside>
  );
}

export default DemoNotice;
