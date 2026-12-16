import React, { useState } from 'react';
import { TAMIL_NADU_KNOWLEDGE } from '../data/tamilNaduKnowledge';
import { SectionHeading } from '../components/SectionHeading';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { ConceptualTamilNaduSvg } from '../components/EditorialIllustrations';
import { DemoNotice } from '../components/DemoNotice';

export function TamilNaduKnowledge() {
  const [activeId, setActiveId] = useState(TAMIL_NADU_KNOWLEDGE.areas[0].id);
  const activeArea =
    TAMIL_NADU_KNOWLEDGE.areas.find((a) => a.id === activeId) || TAMIL_NADU_KNOWLEDGE.areas[0];

  return (
    <section
      id="tamil-nadu-knowledge"
      className="leo-section bg-[#F8F5ED] border-b border-[#D8D9D0]"
      aria-label="Tamil Nadu Administration and Heritage Learning"
    >
      <div className="leo-container">
        <div data-aos="fade-up">
          <SectionHeading
            label={TAMIL_NADU_KNOWLEDGE.sectionLabel}
            heading={TAMIL_NADU_KNOWLEDGE.heading}
            tamilHeading={TAMIL_NADU_KNOWLEDGE.tamilHeading}
            description={TAMIL_NADU_KNOWLEDGE.description}
          />
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Conceptual Tamil Nadu SVG Illustration */}
          <div className="lg:col-span-4" data-aos="fade-right">
            <ConceptualTamilNaduSvg activeAreaTitle={activeArea.title} className="w-full h-auto" />
          </div>

          {/* Right Selectable Categories + Active Detail */}
          <div className="lg:col-span-8 space-y-6" data-aos="fade-left">
            <div
              className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2.5"
              role="tablist"
              aria-label="Tamil Nadu Knowledge Learning Areas"
            >
              {TAMIL_NADU_KNOWLEDGE.areas.map((area) => {
                const isSelected = area.id === activeId;
                return (
                  <button
                    key={area.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveId(area.id)}
                    className={`p-3.5 rounded border text-left transition-all cursor-pointer min-h-[56px] ${
                      isSelected
                        ? 'bg-[#8A4032] text-[#F8F5ED] border-[#6e3126]'
                        : 'bg-[#F2EDE2] text-[#20282A] border-[#D8D9D0] hover:border-[#8A4032]'
                    }`}
                  >
                    <span
                      className={`block font-reference text-[10px] ${
                        isSelected ? 'text-[#F1E3D2]' : 'text-[#8D592C]'
                      }`}
                    >
                      {area.number}
                    </span>
                    <span className="text-xs sm:text-sm font-semibold block leading-snug mt-0.5">
                      {area.title}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="bg-white border border-[#D8D9D0] rounded-md p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-7 space-y-4">
                <div>
                  <span className="font-reference text-xs uppercase tracking-widest text-[#8A4032]">
                    Knowledge Series {activeArea.number}
                  </span>
                  <h3 className="programme-heading font-bold text-[#20282A] mt-1">
                    {activeArea.title}
                  </h3>
                  <p lang="ta" className="tamil-text text-base font-medium text-[#8D592C]">
                    {activeArea.tamilTitle}
                  </p>
                </div>

                <p className="text-sm sm:text-base text-[#303B3D] leading-relaxed">
                  {activeArea.description}
                </p>

                <ul className="space-y-2 pt-1">
                  {activeArea.highlights.map((h) => (
                    <li key={h} className="text-sm text-[#20282A] flex items-center gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#8A4032]" aria-hidden="true" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="md:col-span-5">
                <ImageWithFallback
                  src={activeArea.image}
                  alt={activeArea.imageAlt}
                  aspectRatio="4 / 3"
                  containerClassName="rounded border border-[#D8D9D0]"
                />
              </div>
            </div>
          </div>
        </div>

        <DemoNotice className="mt-8">{TAMIL_NADU_KNOWLEDGE.notice}</DemoNotice>
      </div>
    </section>
  );
}

export default TamilNaduKnowledge;
