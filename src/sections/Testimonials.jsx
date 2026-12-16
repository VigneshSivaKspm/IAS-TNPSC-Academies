import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { TESTIMONIALS, TESTIMONIALS_NOTICE } from '../data/testimonials';
import { SectionHeading } from '../components/SectionHeading';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { DemoNotice } from '../components/DemoNotice';

export function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = TESTIMONIALS[activeIndex];

  return (
    <section
      id="perspectives"
      className="leo-section bg-[#F2EDE2] border-b border-[#D8D9D0]"
      aria-label="Aspirant and Parent Perspectives"
    >
      <div className="leo-container space-y-10">
        <div data-aos="fade-up">
          <SectionHeading
            label="25 / DIFFERENT PREPARATION PERSPECTIVES"
            heading="Learning Through Different Experiences."
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#F8F5ED] border border-[#D8D9D0] rounded-md p-6 sm:p-10">
          <div className="lg:col-span-8 space-y-6">
            <div className="flex items-center justify-between gap-4 border-b border-[#D8D9D0] pb-4">
              <span className="font-reference text-xs uppercase tracking-wider px-3 py-1 rounded bg-[#E2EFF0] text-[#103E46]">
                {current.perspective}
              </span>
              <span className="font-reference text-xs text-[#8D592C]">
                Perspective 0{activeIndex + 1} / 0{TESTIMONIALS.length}
              </span>
            </div>

            <div className="relative">
              <span
                className="font-editorial text-6xl text-[#C28B55]/50 leading-none select-none block mb-1"
                aria-hidden="true"
              >
                “
              </span>
              <blockquote className="font-editorial text-xl sm:text-3xl text-[#20282A] leading-snug">
                {current.quote}”
              </blockquote>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#D8D9D0]">
              <div>
                <p className="font-semibold text-[#103E46]">{current.author}</p>
                <p className="font-reference text-xs text-[#8D592C]">
                  Fictional Demonstration Quotation
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous perspective"
                  onClick={() =>
                    setActiveIndex((activeIndex - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
                  }
                  className="min-w-[44px] min-h-[44px] rounded border border-[#D8D9D0] bg-white hover:bg-[#E2EFF0] inline-flex items-center justify-center cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label="Next perspective"
                  onClick={() => setActiveIndex((activeIndex + 1) % TESTIMONIALS.length)}
                  className="min-w-[44px] min-h-[44px] rounded border border-[#D8D9D0] bg-white hover:bg-[#E2EFF0] inline-flex items-center justify-center cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4">
            <ImageWithFallback
              src="/assets/images/facilities/books.jpg"
              alt="Organised reference volumes representing diverse preparation journeys"
              aspectRatio="4 / 3"
              containerClassName="rounded border border-[#D8D9D0]"
            />
          </div>
        </div>

        <DemoNotice>{TESTIMONIALS_NOTICE}</DemoNotice>
      </div>
    </section>
  );
}

export default Testimonials;
