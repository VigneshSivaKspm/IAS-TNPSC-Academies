import React, { useState } from 'react';
import { PREPARATION_FRAMEWORK } from '../data/preparationFramework';
import { SectionHeading } from '../components/SectionHeading';
import { ImageWithFallback } from '../components/ImageWithFallback';

export function PreparationFramework() {
  const [activeId, setActiveId] = useState(PREPARATION_FRAMEWORK.pillars[0].id);
  const activePillar =
    PREPARATION_FRAMEWORK.pillars.find((p) => p.id === activeId) || PREPARATION_FRAMEWORK.pillars[0];

  return (
    <section
      id="preparation-framework"
      className="leo-section bg-[#F8F5ED] border-b border-[#D8D9D0]"
      aria-label="The Eight Pillars of Preparation"
    >
      <div className="leo-container">
        <div data-aos="fade-up">
          <SectionHeading
            label={PREPARATION_FRAMEWORK.sectionLabel}
            heading={PREPARATION_FRAMEWORK.heading}
          />
        </div>

        {/* Desktop Interactive Chapter Framework */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Pillar Selector Grid */}
          <div
            className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3"
            role="tablist"
            aria-label="Eight Preparation Pillars"
          >
            {PREPARATION_FRAMEWORK.pillars.map((pillar) => {
              const isSelected = pillar.id === activeId;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(pillar.id)}
                  className={`text-left p-4 sm:p-5 rounded border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#103E46] text-[#F8F5ED] border-[#082B32] shadow-sm'
                      : 'bg-white text-[#20282A] border-[#D8D9D0] hover:border-[#103E46]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span
                      className={`font-reference text-xs font-semibold ${
                        isSelected ? 'text-[#C28B55]' : 'text-[#8D592C]'
                      }`}
                    >
                      PILLAR {pillar.number}
                    </span>
                  </div>
                  <h3 className="font-editorial text-lg font-bold">{pillar.title}</h3>
                  <p
                    className={`text-xs sm:text-sm mt-1.5 leading-relaxed ${
                      isSelected ? 'text-[#E2EFF0]/85' : 'text-[#5D6B6E]'
                    }`}
                  >
                    {pillar.explanation}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Active Pillar Detail Spread */}
          <div
            role="tabpanel"
            className="lg:col-span-6 bg-[#F2EDE2] border border-[#D8D9D0] rounded-md p-6 sm:p-8 space-y-5"
          >
            <div className="flex items-baseline justify-between gap-4 border-b border-[#D8D9D0] pb-4">
              <div>
                <span className="font-reference text-xs uppercase tracking-widest text-[#8D592C]">
                  Chapter {activePillar.number} / 08
                </span>
                <h3 className="secondary-heading font-bold text-[#103E46] mt-1">
                  {activePillar.title}
                </h3>
              </div>
              <span className="font-editorial text-4xl sm:text-5xl font-bold text-[#C28B55]/60">
                {activePillar.number}
              </span>
            </div>

            <p className="font-editorial italic text-lg text-[#20282A]">{activePillar.explanation}</p>
            <p className="text-sm sm:text-base text-[#303B3D] leading-relaxed">{activePillar.detail}</p>

            <ImageWithFallback
              src={activePillar.image}
              alt={activePillar.imageAlt}
              aspectRatio="16 / 10"
              containerClassName="rounded border border-[#D8D9D0]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default PreparationFramework;
