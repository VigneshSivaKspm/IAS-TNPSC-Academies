import React, { useState, useEffect, useRef } from 'react';
import { X, ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import {
  ACADEMY_EVENTS,
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  GALLERY_NOTICE,
} from '../data/gallery';
import { SectionHeading } from '../components/SectionHeading';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { DemoNotice } from '../components/DemoNotice';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';

export function AcademyGalleryEvents() {
  const [selectedCategory, setSelectedCategory] = useState('All Moments');
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const closeBtnRef = useRef(null);

  const visibleImages =
    selectedCategory === 'All Moments'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  useBodyScrollLock(lightboxIndex !== null);

  useEffect(() => {
    if (lightboxIndex === null) return undefined;
    const timer = setTimeout(() => closeBtnRef.current?.focus(), 20);
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev + 1) % visibleImages.length);
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev - 1 + visibleImages.length) % visibleImages.length);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, visibleImages.length]);

  const activeLightboxItem = lightboxIndex !== null ? visibleImages[lightboxIndex] : null;

  return (
    <section
      id="gallery-events"
      className="leo-section bg-[#F2EDE2] border-b border-[#D8D9D0]"
      aria-label="Academy Gallery and Learning Events"
    >
      <div className="leo-container space-y-12">
        <div data-aos="fade-up">
          <SectionHeading
            label="24 / LIFE AT THE ACADEMY"
            heading="Moments of Learning and Discovery."
          />
        </div>

        {/* Eight Illustrative Academy Events */}
        <div className="space-y-4">
          <p className="font-reference text-xs uppercase tracking-widest text-[#8D592C]">
            Eight Illustrative Academy Events (Fictional Examples)
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ACADEMY_EVENTS.map((ev) => (
              <div
                key={ev.id}
                className="bg-[#F8F5ED] border border-[#D8D9D0] p-5 rounded space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-reference text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-[#E2EFF0] text-[#103E46]">
                    {ev.category}
                  </span>
                  <span className="font-reference text-[10px] text-[#8D592C]">Fictional Demo</span>
                </div>
                <h3 className="font-editorial text-base font-bold text-[#20282A]">{ev.title}</h3>
                <p className="text-xs text-[#303B3D] leading-relaxed">{ev.summary}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Gallery Filter Bar */}
        <div className="space-y-6">
          <div
            className="flex flex-wrap gap-2 pb-4 border-b border-[#D8D9D0]"
            role="tablist"
            aria-label="Filter academy gallery photographs"
          >
            {GALLERY_CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setSelectedCategory(cat);
                    setLightboxIndex(null);
                  }}
                  className={`min-h-[42px] px-3.5 py-1.5 rounded text-xs sm:text-sm font-medium border cursor-pointer transition-colors ${
                    isSelected
                      ? 'bg-[#103E46] text-white border-[#103E46]'
                      : 'bg-white text-[#303B3D] border-[#D8D9D0] hover:border-[#103E46]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Newspaper-Inspired Photographic Mosaic */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {visibleImages.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className={`group relative text-left bg-white border border-[#D8D9D0] p-2 rounded-sm overflow-hidden cursor-pointer ${
                  item.span === 'wide' ? 'sm:col-span-2' : ''
                }`}
              >
                <div className="relative">
                  <ImageWithFallback
                    src={item.image}
                    alt={`${item.title} — ${item.category} illustrative demonstration image`}
                    aspectRatio={item.span === 'wide' ? '16 / 9' : '4 / 3'}
                    containerClassName="rounded-[2px]"
                  />
                  <span className="absolute top-2 right-2 w-8 h-8 rounded bg-[#082B32]/80 text-[#F8F5ED] inline-flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Expand className="w-4 h-4" aria-hidden="true" />
                  </span>
                </div>
                <div className="pt-2.5 px-1 flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#20282A]">{item.title}</span>
                  <span className="font-reference text-[10px] text-[#8D592C] shrink-0">
                    {item.category}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        <DemoNotice>{GALLERY_NOTICE}</DemoNotice>
      </div>

      {/* Accessible Gallery Lightbox */}
      {activeLightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-[#082B32]/92 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`Gallery preview: ${activeLightboxItem.title}`}
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxIndex(null);
          }}
        >
          <div className="w-full max-w-4xl bg-[#F8F5ED] border border-[#C28B55]/40 rounded-md overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 bg-[#082B32] text-[#F8F5ED]">
              <div>
                <p className="font-reference text-[10.5px] uppercase tracking-wider text-[#C28B55]">
                  {activeLightboxItem.category} • Image {lightboxIndex + 1} of {visibleImages.length}
                </p>
                <h3 className="font-editorial text-lg font-bold">{activeLightboxItem.title}</h3>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close gallery lightbox"
                className="min-w-[44px] min-h-[44px] rounded border border-[#C28B55]/40 inline-flex items-center justify-center text-[#F8F5ED] hover:bg-[#103E46] cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="p-4 bg-[#F2EDE2]">
              <ImageWithFallback
                src={activeLightboxItem.image}
                alt={activeLightboxItem.title}
                aspectRatio="16 / 10"
                containerClassName="rounded border border-[#D8D9D0]"
              />
            </div>

            <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-t border-[#D8D9D0] bg-[#F8F5ED]">
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((lightboxIndex - 1 + visibleImages.length) % visibleImages.length)
                }
                className="btn-secondary min-h-[44px] px-4 py-2 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                <span>Previous</span>
              </button>
              <span className="font-reference text-xs text-[#5D6B6E]">
                {lightboxIndex + 1} / {visibleImages.length}
              </span>
              <button
                type="button"
                onClick={() => setLightboxIndex((lightboxIndex + 1) % visibleImages.length)}
                className="btn-secondary min-h-[44px] px-4 py-2 cursor-pointer"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default AcademyGalleryEvents;
