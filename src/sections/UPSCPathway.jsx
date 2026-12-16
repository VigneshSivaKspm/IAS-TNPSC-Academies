import React, { useState } from 'react';
import { Landmark, Check } from 'lucide-react';
import { UPSC_PATHWAY } from '../data/upscPathway';
import { SectionHeading } from '../components/SectionHeading';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { DemoNotice } from '../components/DemoNotice';

export function UPSCPathway() {
  const [activeStageId, setActiveStageId] = useState(UPSC_PATHWAY.stages[0].id);
  const activeStage = UPSC_PATHWAY.stages.find((s) => s.id === activeStageId) || UPSC_PATHWAY.stages[0];

  return (
    <section
      id="upsc-pathway"
      className="leo-section bg-[#E2EFF0]/55 border-b border-[#D8D9D0]"
      aria-label="UPSC Civil Services Examination Pathway"
    >
      <div className="leo-container">
        <div data-aos="fade-up">
          <SectionHeading
            label={UPSC_PATHWAY.sectionLabel}
            heading={UPSC_PATHWAY.heading}
            description={UPSC_PATHWAY.description}
          />
        </div>

        {/* Accessible Stage Selector + Vertical Editorial Handbook */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Vertical Copper Timeline Selector */}
          <div className="lg:col-span-5 space-y-4" role="tablist" aria-label="UPSC Examination Stages">
            {UPSC_PATHWAY.stages.map((stage, idx) => {
              const isSelected = stage.id === activeStageId;
              return (
                <button
                  key={stage.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`upsc-panel-${stage.id}`}
                  onClick={() => setActiveStageId(stage.id)}
                  data-aos="fade-up"
                  data-aos-delay={idx * 80}
                  className={`w-full text-left p-5 sm:p-6 rounded-md border transition-all cursor-pointer flex items-start gap-5 ${
                    isSelected
                      ? 'bg-[#103E46] text-[#F8F5ED] border-[#082B32] shadow-md'
                      : 'bg-white text-[#20282A] border-[#D8D9D0] hover:border-[#103E46]'
                  }`}
                >
                  <span
                    className={`font-editorial text-3xl sm:text-4xl font-bold leading-none shrink-0 ${
                      isSelected ? 'text-[#C28B55]' : 'text-[#103E46]/40'
                    }`}
                  >
                    {stage.number}
                  </span>
                  <div>
                    <span
                      className={`block font-reference text-[10px] uppercase tracking-widest mb-1 ${
                        isSelected ? 'text-[#F1E3D2]' : 'text-[#8D592C]'
                      }`}
                    >
                      Stage {stage.number}
                    </span>
                    <span className="font-editorial text-lg sm:text-xl font-bold block">
                      {stage.title}
                    </span>
                    <span
                      className={`text-sm mt-1 block ${
                        isSelected ? 'text-[#E2EFF0]/85' : 'text-[#5D6B6E]'
                      }`}
                    >
                      {stage.subtitle}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Detailed Handbook Panel */}
          <div
            id={`upsc-panel-${activeStage.id}`}
            role="tabpanel"
            className="lg:col-span-7 bg-white border border-[#D8D9D0] rounded-md p-6 sm:p-8 shadow-xs"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D8D9D0] pb-4">
              <div>
                <span className="font-reference text-xs uppercase tracking-widest text-[#8D592C]">
                  UPSC Civil Services • Stage {activeStage.number}
                </span>
                <h3 className="programme-heading font-bold text-[#103E46] mt-1">
                  {activeStage.title}
                </h3>
              </div>
              <span className="font-reference text-xs px-3 py-1 rounded bg-[#E2EFF0] text-[#103E46]">
                Illustrative Overview
              </span>
            </div>

            <p className="mt-4 text-base text-[#303B3D] leading-relaxed">{activeStage.description}</p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6 items-start">
              <div>
                <p className="font-reference text-[11px] uppercase tracking-wider text-[#8D592C] mb-3">
                  Preparation Focus Directory
                </p>
                <ul className="space-y-2.5 text-sm text-[#20282A]">
                  {activeStage.focusAreas.map((focus) => (
                    <li key={focus} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#103E46] shrink-0 mt-0.5" strokeWidth={2} aria-hidden="true" />
                      <span>{focus}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <ImageWithFallback
                src={activeStage.image}
                alt={activeStage.imageAlt}
                aspectRatio="4 / 3"
                containerClassName="rounded border border-[#D8D9D0]"
              />
            </div>
          </div>
        </div>

        {/* Public Service Career Awareness Panel */}
        <div
          data-aos="fade-up"
          className="mt-12 bg-[#F8F5ED] border border-[#D8D9D0] rounded-md p-6 sm:p-8"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#D8D9D0] pb-5">
            <div className="flex items-center gap-3">
              <Landmark className="w-5 h-5 text-[#103E46]" strokeWidth={1.75} aria-hidden="true" />
              <h3 className="font-editorial text-xl sm:text-2xl font-bold text-[#20282A]">
                {UPSC_PATHWAY.careerAwareness.heading}
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-[#5D6B6E] max-w-xl">
              {UPSC_PATHWAY.careerAwareness.note}
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {UPSC_PATHWAY.careerAwareness.services.map((service) => (
              <div key={service.code} className="border-l-2 border-[#C28B55] pl-4 py-1">
                <span className="font-reference text-[11px] uppercase tracking-widest text-[#8D592C]">
                  {service.code}
                </span>
                <h4 className="font-semibold text-[#103E46] mt-0.5 text-base">{service.name}</h4>
                <p className="text-sm text-[#303B3D] mt-1 leading-relaxed">{service.focus}</p>
              </div>
            ))}
          </div>
        </div>

        <DemoNotice className="mt-8">{UPSC_PATHWAY.notice}</DemoNotice>
      </div>
    </section>
  );
}

export default UPSCPathway;
