import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';

export function NavigationDropdown({ item, isActive, onSelect }) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <button
        type="button"
        aria-expanded={isOpen}
        aria-haspopup="true"
        onClick={() => setIsOpen((prev) => !prev)}
        className={`inline-flex items-center gap-1.5 py-2.5 px-1 text-[14.5px] font-medium transition-colors cursor-pointer ${
          isActive ? 'text-[#103E46] font-semibold' : 'text-[#303B3D] hover:text-[#103E46]'
        }`}
      >
        <span>{item.label}</span>
        <ChevronDown
          className={`w-3.5 h-3.5 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
          strokeWidth={1.75}
          aria-hidden="true"
        />
      </button>

      {isOpen && (
        <div
          className="absolute left-0 top-full pt-1 w-72 z-40"
          role="menu"
          aria-label={`${item.label} submenu`}
        >
          <div className="bg-[#F8F5ED] border border-[#D8D9D0] rounded-md shadow-xl py-2">
            <div className="px-4 py-1.5 border-b border-[#D8D9D0] mb-1">
              <span className="font-reference text-[10px] uppercase tracking-widest text-[#8D592C]">
                {item.label} Pathway Directory
              </span>
            </div>
            {item.dropdown.map((subItem) => (
              <a
                key={subItem.label}
                href={subItem.href}
                role="menuitem"
                onClick={() => {
                  setIsOpen(false);
                  if (onSelect && subItem.filter) onSelect(subItem.filter);
                }}
                className="block px-4 py-2 text-sm text-[#20282A] hover:bg-[#E2EFF0] hover:text-[#103E46] transition-colors"
              >
                {subItem.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default NavigationDropdown;
