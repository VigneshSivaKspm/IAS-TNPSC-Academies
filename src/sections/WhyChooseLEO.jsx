import React from 'react';
import { WHY_CHOOSE_LEO } from '../data/scholarships';
import { SectionHeading } from '../components/SectionHeading';
import { ImageWithFallback } from '../components/ImageWithFallback';

export function WhyChooseLEO() {
  return (
    <section
      id="why-choose-leo"
      className="leo-section dark-surface bg-[#103E46] text-[#F8F5ED] border-b border-[#082B32]"
      aria-label="Why Choose LEO IAS & TNPSC Academy"
    >
      <div className="leo-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-6" data-aos="fade-right">
            <SectionHeading
              dark
              label="22 / THE LEO APPROACH"
              heading={'Preparation With Depth.\nLearning With Direction.'}
            />

            <ImageWithFallback
              src="/assets/images/facilities/study-hall.jpg"
              alt="Aspirant reading academic materials in a calm study room"
              aspectRatio="4 / 3"
              containerClassName="rounded border border-[#C28B55]/40"
            />

            <blockquote className="border-l-2 border-[#C28B55] pl-5 font-editorial italic text-xl text-[#F1E3D2]">
              “Thoughtful preparation values steady clarity over shortcuts or unrealistic assurances.”
            </blockquote>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4" data-aos="fade-left">
            {WHY_CHOOSE_LEO.map((item) => (
              <div
                key={item.number}
                className="bg-[#082B32]/80 border border-[#C28B55]/30 p-5 rounded"
              >
                <span className="font-reference text-xs text-[#C28B55]">{item.number}</span>
                <h3 className="font-editorial text-lg font-bold text-[#F8F5ED] mt-1">
                  {item.title}
                </h3>
                <p className="text-sm text-[#E2EFF0]/85 mt-1.5 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhyChooseLEO;
