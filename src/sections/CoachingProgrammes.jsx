import React, { useState } from 'react';
import { ArrowUpRight, Clock, Layers, BookOpen } from 'lucide-react';
import { PROGRAMMES, PROGRAMME_FILTERS, PROGRAMMES_DISCLAIMER } from '../data/programmes';
import { THEME_TOKENS } from '../config/theme';
import { SectionHeading } from '../components/SectionHeading';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { InformationDialog } from '../components/InformationDialog';
import { DemoNotice } from '../components/DemoNotice';

export function CoachingProgrammes({
  activeFilter,
  onFilterChange,
  onSelectEnquiryProgramme,
}) {
  const [selectedProgramme, setSelectedProgramme] = useState(null);

  const filtered =
    activeFilter === 'All Programmes'
      ? PROGRAMMES
      : PROGRAMMES.filter((p) => p.tags.includes(activeFilter));

  const featuredProgrammes = filtered.filter((p) => p.featured);
  const directoryProgrammes = filtered.filter((p) => !p.featured);

  return (
    <section
      id="programmes"
      className="leo-section bg-[#F8F5ED] border-b border-[#D8D9D0]"
      aria-label="Complete Coaching Programme Catalogue"
    >
      <div className="leo-container">
        <div data-aos="fade-up">
          <SectionHeading
            label="03 / OUR PREPARATION PROGRAMMES"
            heading="Structured Programmes for Different Ambitions."
            description="Explore illustrative civil services preparation programmes covering foundational learning, examination-stage preparation, general studies, language support and targeted practice."
          />
        </div>

        {/* Accessible Static Filter Tabs */}
        <div
          className="mt-10 flex flex-wrap items-center gap-2.5 pb-6 border-b border-[#D8D9D0]"
          role="tablist"
          aria-label="Filter coaching programmes"
        >
          {PROGRAMME_FILTERS.map((filter) => {
            const isSelected = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => onFilterChange(filter)}
                className={`min-h-[44px] px-4 py-2 rounded text-sm font-medium transition-colors cursor-pointer border ${
                  isSelected
                    ? 'bg-[#103E46] text-[#F8F5ED] border-[#103E46]'
                    : 'bg-white text-[#303B3D] border-[#D8D9D0] hover:border-[#103E46] hover:text-[#103E46]'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* Featured Programme Compositions (Max 2 Large Editorial Spreads) */}
        {featuredProgrammes.length > 0 && (
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-8">
            {featuredProgrammes.map((prog) => {
              const badgeStyle =
                THEME_TOKENS.categoryColors[prog.categoryColor] || THEME_TOKENS.categoryColors['General Studies'];
              return (
                <article
                  key={prog.id}
                  data-aos="fade-up"
                  className="bg-white border border-[#D8D9D0] rounded-md overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <ImageWithFallback
                      src={prog.image}
                      alt={prog.imageAlt}
                      aspectRatio="16 / 10"
                    />
                    <div className="p-6 sm:p-8 space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className="font-reference text-[11px] uppercase tracking-wider px-2.5 py-1 rounded border"
                          style={{
                            backgroundColor: badgeStyle.bg,
                            color: badgeStyle.text,
                            borderColor: badgeStyle.border,
                          }}
                        >
                          {prog.category}
                        </span>
                        <span className="font-reference text-xs text-[#8D592C]">
                          Programme {prog.number} • Featured
                        </span>
                      </div>

                      <h3 className="programme-heading font-bold text-[#20282A]">{prog.title}</h3>
                      <p className="text-sm sm:text-base text-[#303B3D] leading-relaxed">{prog.overview}</p>

                      <div className="flex flex-wrap gap-4 text-xs text-[#5D6B6E] pt-1">
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-[#103E46]" aria-hidden="true" />
                          {prog.duration}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Layers className="w-3.5 h-3.5 text-[#103E46]" aria-hidden="true" />
                          {prog.format}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="px-6 sm:px-8 pb-6 sm:pb-8 pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-[#D8D9D0]/70">
                    <span className="text-xs text-[#5D6B6E]">
                      {prog.learningAreas.slice(0, 4).join(' • ')}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedProgramme(prog)}
                      className="btn-primary cursor-pointer"
                    >
                      <span>{prog.ctaLabel}</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Structured Editorial Course Directory */}
        {directoryProgrammes.length > 0 && (
          <div className="mt-10 border-t border-[#D8D9D0]">
            {directoryProgrammes.map((prog, idx) => {
              const badgeStyle =
                THEME_TOKENS.categoryColors[prog.categoryColor] || THEME_TOKENS.categoryColors['General Studies'];
              return (
                <article
                  key={prog.id}
                  data-aos="fade-up"
                  data-aos-delay={Math.min(idx * 50, 200)}
                  className="py-6 sm:py-7 border-b border-[#D8D9D0] grid grid-cols-1 lg:grid-cols-12 gap-5 items-center"
                >
                  <div className="lg:col-span-2 flex items-center gap-4">
                    <span className="font-editorial text-2xl font-bold text-[#C28B55] w-9 shrink-0">
                      {prog.number}
                    </span>
                    <div className="w-24 sm:w-28 shrink-0">
                      <ImageWithFallback
                        src={prog.image}
                        alt={prog.imageAlt}
                        aspectRatio="4 / 3"
                        containerClassName="rounded border border-[#D8D9D0]"
                      />
                    </div>
                  </div>

                  <div className="lg:col-span-6 space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className="font-reference text-[10.5px] uppercase tracking-wider px-2 py-0.5 rounded border"
                        style={{
                          backgroundColor: badgeStyle.bg,
                          color: badgeStyle.text,
                          borderColor: badgeStyle.border,
                        }}
                      >
                        {prog.category}
                      </span>
                      <span className="font-reference text-xs text-[#5D6B6E]">
                        {prog.duration} • {prog.format}
                      </span>
                    </div>
                    <h3 className="font-editorial text-xl font-bold text-[#20282A]">{prog.title}</h3>
                    <p className="text-sm text-[#303B3D] leading-relaxed">{prog.overview}</p>
                  </div>

                  <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col xl:flex-row items-start sm:items-center lg:items-end justify-end gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedProgramme(prog)}
                      className="btn-secondary cursor-pointer whitespace-nowrap"
                    >
                      <span>{prog.ctaLabel}</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <DemoNotice className="mt-8">{PROGRAMMES_DISCLAIMER}</DemoNotice>
      </div>

      {/* Accessible Static Programme Detail Dialog */}
      <InformationDialog
        isOpen={Boolean(selectedProgramme)}
        onClose={() => setSelectedProgramme(null)}
        eyebrow={selectedProgramme ? `${selectedProgramme.category} • Programme ${selectedProgramme.number}` : ''}
        title={selectedProgramme?.title || ''}
      >
        {selectedProgramme && (
          <div className="space-y-6">
            <ImageWithFallback
              src={selectedProgramme.image}
              alt={selectedProgramme.imageAlt}
              aspectRatio="16 / 9"
              containerClassName="rounded border border-[#D8D9D0]"
            />

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-[#F2EDE2] p-4 rounded border border-[#D8D9D0] text-sm">
              <div>
                <span className="block font-reference text-[10px] uppercase tracking-wider text-[#8D592C]">
                  Illustrative Duration
                </span>
                <span className="font-semibold text-[#103E46]">{selectedProgramme.duration}</span>
              </div>
              <div>
                <span className="block font-reference text-[10px] uppercase tracking-wider text-[#8D592C]">
                  Learning Format
                </span>
                <span className="font-semibold text-[#103E46]">{selectedProgramme.format}</span>
              </div>
              <div>
                <span className="block font-reference text-[10px] uppercase tracking-wider text-[#8D592C]">
                  Related Demo Batch
                </span>
                <span className="font-semibold text-[#103E46]">{selectedProgramme.relatedBatch}</span>
              </div>
            </div>

            <div>
              <h4 className="font-editorial text-lg font-bold text-[#103E46] mb-2">Programme Overview</h4>
              <p className="text-sm sm:text-base text-[#303B3D] leading-relaxed">
                {selectedProgramme.overview}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <h4 className="font-reference text-xs uppercase tracking-wider text-[#8D592C] mb-2.5">
                  Sample Learning Areas
                </h4>
                <ul className="space-y-1.5 text-sm text-[#20282A]">
                  {selectedProgramme.learningAreas.map((area) => (
                    <li key={area} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C28B55]" aria-hidden="true" />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-reference text-xs uppercase tracking-wider text-[#8D592C] mb-2.5">
                  Illustrative Learning Resources
                </h4>
                <ul className="space-y-2 text-sm text-[#20282A]">
                  {selectedProgramme.resources.map((res) => (
                    <li key={res} className="flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-[#103E46] shrink-0" aria-hidden="true" />
                      <span>{res}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <DemoNotice>{PROGRAMMES_DISCLAIMER}</DemoNotice>

            <div className="flex flex-wrap justify-end gap-3 pt-2 border-t border-[#D8D9D0]">
              <button
                type="button"
                onClick={() => setSelectedProgramme(null)}
                className="btn-secondary cursor-pointer"
              >
                Close Preview
              </button>
              <a
                href="#enquiry-preview"
                onClick={() => {
                  if (onSelectEnquiryProgramme) {
                    onSelectEnquiryProgramme(selectedProgramme);
                  }
                  setSelectedProgramme(null);
                }}
                className="btn-primary"
              >
                <span>Preview in Enquiry Form</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        )}
      </InformationDialog>
    </section>
  );
}

export default CoachingProgrammes;
