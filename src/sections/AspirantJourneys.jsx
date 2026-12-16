import React from 'react';
import { ASPIRANT_JOURNEYS, JOURNEYS_NOTICE } from '../data/aspirantJourneys';
import { SectionHeading } from '../components/SectionHeading';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { DemoNotice } from '../components/DemoNotice';

export function AspirantJourneys() {
  return (
    <section
      id="aspirant-journeys"
      className="leo-section bg-[#F2EDE2] border-b border-[#D8D9D0]"
      aria-label="Every Aspirant Has a Story"
    >
      <div className="leo-container space-y-12">
        <div data-aos="fade-up">
          <SectionHeading
            label="21 / THE PEOPLE BEHIND THE AMBITION"
            heading={'Different Backgrounds.\nA Shared Sense of Purpose.'}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ASPIRANT_JOURNEYS.map((j, idx) => (
            <article
              key={j.id}
              data-aos="fade-up"
              data-aos-delay={Math.min(idx * 60, 240)}
              className="bg-[#F8F5ED] border border-[#D8D9D0] rounded-md overflow-hidden flex flex-col"
            >
              <ImageWithFallback src={j.image} alt={j.imageAlt} aspectRatio="16 / 10" />
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-reference text-[11px] uppercase tracking-wider text-[#8D592C]">
                      Journey {j.number}
                    </span>
                    <span className="font-reference text-[10.5px] px-2.5 py-0.5 rounded bg-[#E2EFF0] text-[#103E46]">
                      {j.goal}
                    </span>
                  </div>
                  <h3 className="font-editorial text-xl font-bold text-[#20282A]">{j.title}</h3>
                  <p className="text-sm text-[#303B3D] leading-relaxed">{j.narrative}</p>
                </div>

                <div className="pt-3 border-t border-[#D8D9D0] text-xs space-y-1.5">
                  <p>
                    <strong className="text-[#8A4032]">Illustrative Challenge:</strong>{' '}
                    <span className="text-[#303B3D]">{j.challenge}</span>
                  </p>
                  <p>
                    <strong className="text-[#103E46]">Learning Focus:</strong>{' '}
                    <span className="text-[#303B3D]">{j.focus}</span>
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <DemoNotice>{JOURNEYS_NOTICE}</DemoNotice>
      </div>
    </section>
  );
}

export default AspirantJourneys;
