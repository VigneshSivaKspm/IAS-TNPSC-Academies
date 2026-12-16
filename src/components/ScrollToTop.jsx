import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';

export function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 560);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll back to top"
      className="fixed bottom-6 right-6 z-40 min-w-[46px] min-h-[46px] rounded bg-[#103E46] text-[#F8F5ED] border border-[#C28B55]/60 shadow-lg hover:bg-[#082B32] inline-flex items-center justify-center cursor-pointer transition-colors"
    >
      <ArrowUp className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
    </button>
  );
}

export default ScrollToTop;
