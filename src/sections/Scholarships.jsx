import React from 'react';
import { SCHOLARSHIPS_DATA } from '../data/scholarships';
import { SectionHeading } from '../components/SectionHeading';
import { DemoNotice } from '../components/DemoNotice';

export function Scholarships() {
  return (
    <section
      id="scholarships"
      className="leo-section bg-[#F8F5ED] border-b border-[#D8D9D0]"
      aria-label="Scholarships and Educational Support"
    >
      <div className="leo-container space-y-10">
        <div data-aos="fade-up">
          <SectionHeading
            label={SCHOLARSHIPS_DATA.sectionLabel}
            heading={SCHOLARSHIPS_DATA.heading}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SCHOLARSHIPS_DATA.categories.map((cat, idx) => (
            <div
              key={cat.number}
              data-aos="fade-up"
              data-aos-delay={Math.min(idx * 60, 240)}
              className="bg-[#F2EDE2] border border-[#D8D9D0] p-6 rounded-md space-y-2.5"
            >
              <span className="font-reference text-xs text-[#8D592C] font-semibold">
                AWARENESS {cat.number}
              </span>
              <h3 className="font-editorial text-lg font-bold text-[#103E46]">{cat.title}</h3>
              <p className="text-sm text-[#303B3D] leading-relaxed">{cat.description}</p>
            </div>
          ))}
        </div>

        <DemoNotice>{SCHOLARSHIPS_DATA.disclaimer}</DemoNotice>
      </div>
    </section>
  );
}

export default Scholarships;
