import React, { useState } from 'react';
import { Menu, Phone, ArrowUpRight } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { BrandLogo } from './BrandLogo';
import { InformationBar } from './InformationBar';
import { NavigationDropdown } from './NavigationDropdown';
import { MobileMenu } from './MobileMenu';
import { useActiveSection } from '../hooks/useActiveSection';

const TRACKED_SECTIONS = [
  'home',
  'upsc-pathway',
  'tnpsc-pathway',
  'preparation-framework',
  'current-affairs',
  'faculty',
  'study-resources',
  'contact',
];

export function Header({ onSelectProgrammeFilter }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeSection = useActiveSection(TRACKED_SECTIONS);

  return (
    <>
      <InformationBar />

      {/* Upper Masthead (Desktop) */}
      <div className="hidden lg:block bg-[#F8F5ED]">
        <div className="leo-container py-4 flex items-center justify-between gap-6">
          <a href="#home" aria-label={`${BRAND_CONFIG.name} Home`} className="focus-visible:outline-2">
            <BrandLogo variant="light" size="desktop" showTagline />
          </a>

          <div className="flex items-center gap-6">
            <div className="text-right">
              <p className="text-xs font-reference uppercase tracking-wider text-[#8D592C]">
                {BRAND_CONFIG.creativeDirection}
              </p>
              <p className="text-sm text-[#303B3D] inline-flex items-center gap-1.5 mt-0.5">
                <Phone className="w-3.5 h-3.5 text-[#103E46]" strokeWidth={1.75} aria-hidden="true" />
                <span>{BRAND_CONFIG.contact.phone}</span>
              </p>
            </div>
            <a href="#programmes" className="btn-primary">
              <span>Explore Courses</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Sticky Editorial Navigation */}
      <header className="sticky top-0 z-40 bg-[#F8F5ED]/95 backdrop-blur-sm border-t border-b border-[#D8D9D0]">
        <div className="leo-container">
          {/* Mobile Compact Header */}
          <div className="flex lg:hidden items-center justify-between gap-3 py-3">
            <a href="#home" aria-label={`${BRAND_CONFIG.name} Home`}>
              <BrandLogo variant="light" size="mobile" />
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded border border-[#D8D9D0] bg-white text-[#103E46] cursor-pointer"
            >
              <Menu className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>

          {/* Desktop Lower Editorial Navigation Row */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center justify-between gap-4 py-1"
          >
            <div className="flex items-center gap-6 xl:gap-8">
              {BRAND_CONFIG.navigation.primaryLinks.map((item) => {
                const isActive = activeSection === item.id || (item.id === 'preparation-method' && activeSection === 'preparation-framework');
                if (item.dropdown) {
                  return (
                    <NavigationDropdown
                      key={item.id}
                      item={item}
                      isActive={isActive}
                      onSelect={onSelectProgrammeFilter}
                    />
                  );
                }
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    className={`py-2.5 text-[14.5px] transition-colors relative ${
                      isActive
                        ? 'text-[#103E46] font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-[#C28B55]'
                        : 'text-[#303B3D] font-medium hover:text-[#103E46]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>

            <div className="flex items-center gap-4">
              <span className="demo-badge">Demo Edition</span>
              <a
                href="#enquiry-preview"
                className="text-sm font-semibold text-[#8A4032] hover:text-[#103E46] inline-flex items-center gap-1 transition-colors"
              >
                <span>Enquiry Preview</span>
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
              </a>
            </div>
          </nav>
        </div>
      </header>

      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        onSelectProgrammeFilter={onSelectProgrammeFilter}
      />
    </>
  );
}

export default Header;
