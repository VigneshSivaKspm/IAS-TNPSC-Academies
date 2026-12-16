import React, { useState } from 'react';
import { GENERAL_STUDIES } from '../data/generalStudies';
import { SectionHeading } from '../components/SectionHeading';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { DemoNotice } from '../components/DemoNotice';

export function GeneralStudies() {
  const [activeId, setActiveId] = useState(GENERAL_STUDIES.domains[0].id);
  const activeDomain =
    GENERAL_STUDIES.domains.find((d) => d.id === activeId) || GENERAL_STUDIES.domains[0];

  return (
    <section
      id="general-studies"
      className="leo-section bg-[#E2EFF0]/45 border-b border-[#D8D9D0]"
      aria-label="General Studies Subject Explorer"
    >
      <div className="leo-container">
        <div data-aos="fade-up">
          <SectionHeading
            label={GENERAL_STUDIES.sectionLabel}
            heading={GENERAL_STUDIES.heading}
          />
        </div>

        {/* 3-Part Academic Subject Directory */}
        <div className="mt-12 bg-white border border-[#D8D9D0] rounded-md overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* Left Numbered Subject List */}
          <div
            className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-[#D8D9D0] bg-[#F2EDE2]/60"
            role="tablist"
            aria-label="Ten General Studies Domains"
          >
            {GENERAL_STUDIES.domains.map((domain) => {
              const isSelected = domain.id === activeId;
              return (
                <button
                  key={domain.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(domain.id)}
                  className={`w-full text-left px-5 py-3.5 border-b border-[#D8D9D0]/80 last:border-b-0 flex items-center gap-3.5 transition-colors cursor-pointer min-h-[48px] ${
                    isSelected
                      ? 'bg-[#103E46] text-[#F8F5ED]'
                      : 'text-[#20282A] hover:bg-[#E2EFF0]/60'
                  }`}
                >
                  <span
                    className={`font-reference text-xs shrink-0 ${
                      isSelected ? 'text-[#C28B55]' : 'text-[#8D592C]'
                    }`}
                  >
                    {domain.number}
                  </span>
                  <span className="text-sm font-semibold">{domain.title}</span>
                </button>
              );
            })}
          </div>

          {/* Centre Selected Subject Details */}
          <div className="lg:col-span-4 p-6 sm:p-8 flex flex-col justify-between space-y-6" role="tabpanel">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2 border-b border-[#D8D9D0] pb-3">
                <span className="font-reference text-xs uppercase tracking-wider text-[#8D592C]">
                  Domain {activeDomain.number}
                </span>
                <span className="font-reference text-[11px] px-2.5 py-0.5 rounded bg-[#E2EFF0] text-[#103E46]">
                  {activeDomain.category}
                </span>
              </div>

              <h3 className="secondary-heading font-bold text-[#103E46]">{activeDomain.title}</h3>
              <p className="text-sm sm:text-base text-[#303B3D] leading-relaxed">
                {activeDomain.description}
              </p>

              <div className="pt-2">
                <p className="font-reference text-[11px] uppercase tracking-wider text-[#8D592C] mb-3">
                  Illustrative Topic Categories
                </p>
                <ul className="space-y-2">
                  {activeDomain.topics.map((topic) => (
                    <li
                      key={topic}
                      className="text-sm text-[#20282A] flex items-start gap-2.5 bg-[#F8F5ED] border border-[#D8D9D0] px-3 py-2 rounded"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C28B55] mt-2 shrink-0" aria-hidden="true" />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right Relevant Photograph */}
          <div className="lg:col-span-4 p-6 sm:p-8 bg-[#F8F5ED] border-t lg:border-t-0 lg:border-l border-[#D8D9D0] flex flex-col justify-between gap-4">
            <ImageWithFallback
              src={activeDomain.image}
              alt={activeDomain.imageAlt}
              aspectRatio="4 / 3"
              containerClassName="rounded border border-[#D8D9D0]"
            />
            <div className="border-t border-[#C28B55]/60 pt-3">
              <p className="font-reference text-[10.5px] uppercase tracking-wider text-[#8D592C]">
                Subject Study Context
              </p>
              <p className="text-xs text-[#303B3D] mt-1">
                {activeDomain.imageAlt}.
              </p>
            </div>
          </div>
        </div>

        <DemoNotice className="mt-8">{GENERAL_STUDIES.notice}</DemoNotice>
      </div>
    </section>
  );
}

export default GeneralStudies;
