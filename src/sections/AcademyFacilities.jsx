import React, { useState } from 'react';
import { ACADEMY_FACILITIES, FACILITIES_NOTICE } from '../data/facilities';
import { SectionHeading } from '../components/SectionHeading';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { DemoNotice } from '../components/DemoNotice';

export function AcademyFacilities() {
  const [selectedId, setSelectedId] = useState(ACADEMY_FACILITIES[0].id);
  const activeFacility =
    ACADEMY_FACILITIES.find((f) => f.id === selectedId) || ACADEMY_FACILITIES[0];

  return (
    <section
      id="facilities"
      className="leo-section bg-[#F8F5ED] border-b border-[#D8D9D0]"
      aria-label="Academy Learning Facilities"
    >
      <div className="leo-container space-y-10">
        <div data-aos="fade-up">
          <SectionHeading
            label="20 / A PLACE FOR PURPOSEFUL LEARNING"
            heading="An Environment Built Around Focus."
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Numbered Editorial Facility Directory */}
          <div
            className="lg:col-span-5 border border-[#D8D9D0] rounded-md overflow-hidden bg-white"
            role="tablist"
            aria-label="Eight Illustrative Academy Facilities"
          >
            {ACADEMY_FACILITIES.map((facil) => {
              const isSelected = facil.id === selectedId;
              return (
                <button
                  key={facil.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(facil.id)}
                  className={`w-full text-left px-5 py-4 border-b border-[#D8D9D0] last:border-b-0 flex items-center gap-4 cursor-pointer transition-colors min-h-[54px] ${
                    isSelected
                      ? 'bg-[#103E46] text-[#F8F5ED]'
                      : 'text-[#20282A] hover:bg-[#F2EDE2]'
                  }`}
                >
                  <span
                    className={`font-reference text-xs shrink-0 ${
                      isSelected ? 'text-[#C28B55]' : 'text-[#8D592C]'
                    }`}
                  >
                    {facil.number}
                  </span>
                  <span className="font-semibold text-sm sm:text-base">{facil.title}</span>
                </button>
              );
            })}
          </div>

          {/* Photography-Led Active Facility View */}
          <div
            role="tabpanel"
            className="lg:col-span-7 bg-[#F2EDE2] border border-[#D8D9D0] rounded-md p-6 sm:p-8 space-y-5"
          >
            <ImageWithFallback
              src={activeFacility.image}
              alt={activeFacility.imageAlt}
              aspectRatio="16 / 10"
              containerClassName="rounded border border-[#D8D9D0]"
            />
            <div className="space-y-2">
              <span className="font-reference text-xs uppercase tracking-widest text-[#8D592C]">
                Facility {activeFacility.number} / 08 — Illustrative Concept
              </span>
              <h3 className="programme-heading font-bold text-[#103E46]">{activeFacility.title}</h3>
              <p className="text-base text-[#303B3D] leading-relaxed">{activeFacility.description}</p>
            </div>
          </div>
        </div>

        <DemoNotice>{FACILITIES_NOTICE}</DemoNotice>
      </div>
    </section>
  );
}

export default AcademyFacilities;
