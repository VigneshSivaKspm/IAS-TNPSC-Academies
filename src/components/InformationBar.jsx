import React from 'react';
import { MapPin, Phone, BookOpen, Compass } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';

export function InformationBar() {
  return (
    <div className="bg-[#082B32] text-[#F8F5ED] border-b border-[#C28B55]/30 text-xs">
      <div className="leo-container py-2">
        {/* Mobile Bar */}
        <div className="flex lg:hidden items-center justify-center text-center">
          <span className="font-reference text-[11px] tracking-wider uppercase text-[#F1E3D2]">
            {BRAND_CONFIG.demonstrationStatus.infoBarMobile}
          </span>
        </div>

        {/* Desktop Bar */}
        <div className="hidden lg:flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-[#E2EFF0]">
            <MapPin className="w-3.5 h-3.5 text-[#C28B55] shrink-0" strokeWidth={1.75} aria-hidden="true" />
            <span>{BRAND_CONFIG.contact.infoBarLocation}</span>
          </div>

          <div className="font-reference text-[11px] tracking-wider uppercase text-[#F1E3D2]">
            UPSC Civil Services • TNPSC Group I, II, IIA &amp; IV
          </div>

          <div className="flex items-center gap-5 text-[#E2EFF0]">
            <a
              href="#programmes"
              className="inline-flex items-center gap-1.5 hover:text-[#C28B55] transition-colors"
            >
              <BookOpen className="w-3.5 h-3.5 text-[#C28B55]" strokeWidth={1.75} aria-hidden="true" />
              <span>Course Information</span>
            </a>
            <a
              href="#study-resources"
              className="inline-flex items-center gap-1.5 hover:text-[#C28B55] transition-colors"
            >
              <Compass className="w-3.5 h-3.5 text-[#C28B55]" strokeWidth={1.75} aria-hidden="true" />
              <span>Preparation Resources</span>
            </a>
            <span className="inline-flex items-center gap-1.5 font-reference text-[11px] text-[#F1E3D2]">
              <Phone className="w-3.5 h-3.5 text-[#C28B55]" strokeWidth={1.75} aria-hidden="true" />
              <span>{BRAND_CONFIG.contact.phone}</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default InformationBar;
