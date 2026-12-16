import React, { useState } from 'react';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { INTERVIEW_AWARENESS } from '../data/interviewPrompts';
import { SectionHeading } from '../components/SectionHeading';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { DemoNotice } from '../components/DemoNotice';

export function InterviewAwareness() {
  const [openPromptId, setOpenPromptId] = useState(INTERVIEW_AWARENESS.prompts[0].id);

  return (
    <section
      id="interview-awareness"
      className="leo-section bg-[#F8F5ED] border-b border-[#D8D9D0]"
      aria-label="Personality Test and Interview Awareness"
    >
      <div className="leo-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-6" data-aos="fade-right">
            <SectionHeading
              label={INTERVIEW_AWARENESS.sectionLabel}
              heading={INTERVIEW_AWARENESS.heading}
              description={INTERVIEW_AWARENESS.description}
            />
            <ImageWithFallback
              src={INTERVIEW_AWARENESS.image}
              alt={INTERVIEW_AWARENESS.imageAlt}
              aspectRatio="4 / 3"
              containerClassName="rounded border border-[#D8D9D0]"
            />
            <DemoNotice>{INTERVIEW_AWARENESS.notice}</DemoNotice>
          </div>

          <div className="lg:col-span-7 space-y-8" data-aos="fade-left">
            {/* Eight Illustrative Preparation Areas */}
            <div>
              <p className="font-reference text-xs uppercase tracking-widest text-[#8D592C] mb-4">
                Eight Illustrative Preparation Areas
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {INTERVIEW_AWARENESS.areas.map((area) => (
                  <div key={area.number} className="bg-[#F2EDE2] border border-[#D8D9D0] p-4 rounded">
                    <span className="font-reference text-[11px] text-[#8D592C]">{area.number}</span>
                    <h3 className="font-editorial text-base font-bold text-[#103E46] mt-0.5">
                      {area.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#303B3D] mt-1 leading-relaxed">
                      {area.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Expandable Sample Interview Discussion Prompts */}
            <div className="bg-white border border-[#D8D9D0] rounded-md p-6 space-y-3">
              <div className="flex items-center gap-2 pb-2 border-b border-[#D8D9D0]">
                <MessageCircle className="w-4 h-4 text-[#103E46]" aria-hidden="true" />
                <h3 className="font-editorial text-lg font-bold text-[#20282A]">
                  Sample Interview Discussion Prompts
                </h3>
              </div>

              <div className="divide-y divide-[#D8D9D0]">
                {INTERVIEW_AWARENESS.prompts.map((item) => {
                  const isOpen = openPromptId === item.id;
                  return (
                    <div key={item.id} className="py-2">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenPromptId(isOpen ? null : item.id)}
                        className="w-full py-2.5 flex items-center justify-between gap-3 text-left font-medium text-sm sm:text-base text-[#103E46] cursor-pointer min-h-[44px]"
                      >
                        <span>“{item.prompt}”</span>
                        <ChevronDown
                          className={`w-4 h-4 shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                          aria-hidden="true"
                        />
                      </button>
                      {isOpen && (
                        <p className="pb-3 text-xs sm:text-sm text-[#303B3D] leading-relaxed pl-3 border-l-2 border-[#C28B55]">
                          {item.reflectionAngle}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default InterviewAwareness;
