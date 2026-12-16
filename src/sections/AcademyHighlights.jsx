import React from 'react';
import { ACADEMY_HIGHLIGHTS, HIGHLIGHTS_DISCLAIMER } from '../data/examCategories';
import { SectionHeading } from '../components/SectionHeading';
import { DemoNotice } from '../components/DemoNotice';

export function AcademyHighlights() {
  return (
    <section
      id="highlights"
      className="leo-section bg-[#F2EDE2] border-b border-[#D8D9D0]"
      aria-label="Academy Preparation Highlights"
    >
      <div className="leo-container">
        <div data-aos="fade-up" className="max-w-3xl">
          <SectionHeading
            label="DEMONSTRATION OVERVIEW"
            heading="Built Around Meaningful Preparation."
          />
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
          {ACADEMY_HIGHLIGHTS.map((item, idx) => (
            <div
              key={item.label}
              data-aos="fade-up"
              data-aos-delay={Math.min(idx * 80, 320)}
              className="border-t border-[#C28B55] pt-5"
            >
              <p className="stat-number text-[#103E46] font-bold">{item.value}</p>
              <p className="mt-3 text-base font-medium text-[#20282A]">{item.label}</p>
            </div>
          ))}
        </div>

        <DemoNotice className="mt-10">{HIGHLIGHTS_DISCLAIMER}</DemoNotice>
      </div>
    </section>
  );
}

export default AcademyHighlights;
