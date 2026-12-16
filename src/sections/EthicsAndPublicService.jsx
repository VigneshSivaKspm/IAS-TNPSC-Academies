import React, { useState } from 'react';
import { PUBLIC_SERVICE_VALUES } from '../data/publicServiceValues';
import { ETHICS_CASE_STUDY } from '../data/ethicsCaseStudies';
import { SectionHeading } from '../components/SectionHeading';
import { PublicServiceCompassSvg } from '../components/EditorialIllustrations';
import { DemoNotice } from '../components/DemoNotice';

export function EthicsAndPublicService() {
  const [activeValueId, setActiveValueId] = useState(PUBLIC_SERVICE_VALUES[0].id);
  const activeValue =
    PUBLIC_SERVICE_VALUES.find((v) => v.id === activeValueId) || PUBLIC_SERVICE_VALUES[0];

  return (
    <section
      id="ethics-public-service"
      className="leo-section bg-[#F2EDE2] border-b border-[#D8D9D0]"
      aria-label="The Public Service Compass — Ethics and Governance"
    >
      <div className="leo-container">
        <div data-aos="fade-up">
          <SectionHeading
            label="13 / CHARACTER AND RESPONSIBILITY"
            heading="Public Service Is More Than a Position."
            description="Civil services preparation provides an opportunity to explore ethical reasoning, institutional responsibilities, public accountability and the importance of responsible decision-making."
          />
        </div>

        {/* Public Service Compass + Eight Values */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5" data-aos="fade-right">
            <PublicServiceCompassSvg
              values={PUBLIC_SERVICE_VALUES}
              activeId={activeValueId}
              onSelect={setActiveValueId}
            />
          </div>

          <div className="lg:col-span-7 space-y-5" data-aos="fade-left">
            <div className="bg-[#103E46] text-[#F8F5ED] p-6 rounded-md border border-[#082B32]">
              <span className="font-reference text-xs uppercase tracking-widest text-[#C28B55]">
                Selected Value {activeValue.number} / 08
              </span>
              <h3 className="secondary-heading font-bold mt-1">{activeValue.name}</h3>
              <p className="text-base text-[#E2EFF0] mt-2">{activeValue.description}</p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {PUBLIC_SERVICE_VALUES.map((val) => {
                const isSelected = val.id === activeValueId;
                return (
                  <button
                    key={val.id}
                    type="button"
                    onClick={() => setActiveValueId(val.id)}
                    className={`p-3 rounded border text-left cursor-pointer transition-colors min-h-[48px] ${
                      isSelected
                        ? 'bg-[#8A4032] text-white border-[#8A4032]'
                        : 'bg-white text-[#20282A] border-[#D8D9D0] hover:border-[#103E46]'
                    }`}
                  >
                    <span
                      className={`block font-reference text-[10px] ${
                        isSelected ? 'text-[#F1E3D2]' : 'text-[#8D592C]'
                      }`}
                    >
                      {val.number}
                    </span>
                    <span className="text-sm font-semibold">{val.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Conceptual Ethics Case Study */}
        <div
          data-aos="fade-up"
          className="mt-12 bg-white border border-[#D8D9D0] rounded-md p-6 sm:p-8 space-y-5"
        >
          <div className="border-b border-[#D8D9D0] pb-4">
            <span className="font-reference text-xs uppercase tracking-widest text-[#8A4032]">
              {ETHICS_CASE_STUDY.label}
            </span>
            <p className="font-editorial italic text-lg sm:text-xl text-[#20282A] mt-2">
              “{ETHICS_CASE_STUDY.scenario}”
            </p>
          </div>

          <div>
            <p className="font-reference text-[11px] uppercase tracking-wider text-[#8D592C] mb-3">
              Discussion Considerations
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {ETHICS_CASE_STUDY.considerations.map((c, idx) => (
                <div key={c} className="bg-[#F8F5ED] border border-[#D8D9D0] p-3.5 rounded text-sm text-[#303B3D]">
                  <span className="font-reference text-[10px] text-[#8D592C] block mb-1">0{idx + 1}</span>
                  {c}
                </div>
              ))}
            </div>
          </div>

          <DemoNotice>{ETHICS_CASE_STUDY.disclaimer}</DemoNotice>
        </div>
      </div>
    </section>
  );
}

export default EthicsAndPublicService;
