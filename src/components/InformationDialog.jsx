import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';

/**
 * Accessible Modal Dialog with focus trapping, Escape-to-close,
 * body scroll lock, and automatic focus restoration on close.
 */
export function InformationDialog({
  isOpen,
  onClose,
  title,
  eyebrow,
  children,
  maxWidth = 'max-w-3xl',
}) {
  const dialogRef = useRef(null);
  const previousFocusRef = useRef(null);

  useBodyScrollLock(isOpen);

  useEffect(() => {
    if (!isOpen) return undefined;
    previousFocusRef.current = document.activeElement;

    const focusTimer = setTimeout(() => {
      if (dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length > 0) {
          focusable[0].focus();
        } else {
          dialogRef.current.focus();
        }
      }
    }, 20);

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key === 'Tab' && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll(
            'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(focusTimer);
      document.removeEventListener('keydown', handleKeyDown);
      if (previousFocusRef.current && typeof previousFocusRef.current.focus === 'function') {
        previousFocusRef.current.focus();
      }
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#082B32]/75 backdrop-blur-xs"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="dialog-heading"
        tabIndex={-1}
        className={`w-full ${maxWidth} max-h-[90vh] overflow-y-auto bg-[#F8F5ED] border border-[#D8D9D0] rounded-lg shadow-2xl text-[#20282A]`}
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 bg-[#F8F5ED]/95 backdrop-blur-xs border-b border-[#D8D9D0] px-6 py-4">
          <div>
            {eyebrow && (
              <p className="font-reference text-[11px] uppercase tracking-widest text-[#8D592C] mb-1">
                {eyebrow}
              </p>
            )}
            <h3 id="dialog-heading" className="font-editorial text-xl sm:text-2xl font-bold text-[#103E46]">
              {title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded border border-[#D8D9D0] bg-white text-[#20282A] hover:bg-[#E2EFF0] cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>
        <div className="p-6 sm:p-8">{children}</div>
      </div>
    </div>
  );
}

export default InformationDialog;
