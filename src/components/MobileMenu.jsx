import React, { useEffect, useState, useRef } from 'react';
import { X, ChevronDown, Phone, Mail, ArrowUpRight } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { BrandLogo } from './BrandLogo';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';

export function MobileMenu({ isOpen, onClose, onSelectProgrammeFilter }) {
  const [expandedGroup, setExpandedGroup] = useState(null);
  const closeBtnRef = useRef(null);

  useBodyScrollLock(isOpen);

  useEffect(() => {
    if (!isOpen) return undefined;
    const timer = setTimeout(() => closeBtnRef.current?.focus(), 20);
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden bg-[#082B32]/70 backdrop-blur-xs flex justify-end"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <nav
        aria-label="Mobile navigation"
        className="w-full max-w-sm h-full bg-[#F8F5ED] text-[#20282A] flex flex-col overflow-y-auto border-l border-[#D8D9D0] shadow-2xl"
      >
        <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-[#D8D9D0] bg-[#F2EDE2]">
          <BrandLogo variant="light" size="mobile" />
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close mobile menu"
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded border border-[#D8D9D0] bg-white text-[#20282A] cursor-pointer"
          >
            <X className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>

        <div className="px-5 py-4 flex-1 space-y-1">
          {BRAND_CONFIG.navigation.primaryLinks.map((item) => {
            if (item.dropdown) {
              const isExpanded = expandedGroup === item.id;
              return (
                <div key={item.id} className="border-b border-[#D8D9D0]/70 pb-1">
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() => setExpandedGroup(isExpanded ? null : item.id)}
                    className="w-full flex items-center justify-between py-3 text-base font-semibold text-[#103E46] cursor-pointer min-h-[44px]"
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                      aria-hidden="true"
                    />
                  </button>
                  {isExpanded && (
                    <div className="pl-3 pb-2 space-y-1">
                      {item.dropdown.map((sub) => (
                        <a
                          key={sub.label}
                          href={sub.href}
                          onClick={() => {
                            if (onSelectProgrammeFilter && sub.filter) {
                              onSelectProgrammeFilter(sub.filter);
                            }
                            onClose();
                          }}
                          className="block py-2 text-sm text-[#303B3D] hover:text-[#103E46]"
                        >
                          {sub.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              );
            }
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={onClose}
                className="flex items-center py-3 text-base font-medium text-[#20282A] border-b border-[#D8D9D0]/70 min-h-[44px]"
              >
                {item.label}
              </a>
            );
          })}
        </div>

        <div className="p-5 bg-[#F2EDE2] border-t border-[#D8D9D0] space-y-4">
          <div className="space-y-1.5 text-sm text-[#303B3D]">
            <p className="font-reference text-[11px] uppercase tracking-wider text-[#8D592C]">
              Demonstration Contact Info
            </p>
            <p className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#103E46]" strokeWidth={1.75} aria-hidden="true" />
              <span>{BRAND_CONFIG.contact.phone}</span>
            </p>
            <p className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#103E46]" strokeWidth={1.75} aria-hidden="true" />
              <span>{BRAND_CONFIG.contact.emails.general}</span>
            </p>
          </div>
          <a
            href="#programmes"
            onClick={onClose}
            className="btn-primary w-full justify-center"
          >
            <span>Explore Courses</span>
            <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
          </a>
        </div>
      </nav>
    </div>
  );
}

export default MobileMenu;
