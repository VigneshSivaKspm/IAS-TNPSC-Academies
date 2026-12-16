import React from 'react';
import { BRAND_CONFIG } from '../config/brand';
import { SectionHeading } from '../components/SectionHeading';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { CivicArchitectureSvg } from '../components/EditorialIllustrations';

const ACADEMY_VALUES = [
  'Academic Integrity',
  'Discipline',
  'Intellectual Curiosity',
  'Ethical Awareness',
  'Public Responsibility',
  'Respectful Discussion',
  'Inclusivity',
  'Continuous Learning',
];

export function AboutAcademy() {
  return (
    <section
      id="about-academy"
      className="leo-section bg-[#F2EDE2] border-b border-[#D8D9D0]"
      aria-label="About LEO IAS & TNPSC Academy"
    >
      <div className="leo-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Narrative & Mission/Vision */}
          <div className="lg:col-span-6 space-y-6" data-aos="fade-right">
            <SectionHeading
              label="04 / OUR PURPOSE"
              heading={'Preparing Aspirants.\nEncouraging Responsible Leadership.'}
            />

            <div className="space-y-4 text-base text-[#303B3D] leading-relaxed">
              <p>
                {BRAND_CONFIG.name} represents a civil services preparation environment built around intellectual
                curiosity, structured learning, academic discipline and an understanding of public responsibility.
              </p>
              <p>
                Preparing for public service examinations involves more than acquiring information. It requires the
                ability to interpret ideas, understand society, communicate clearly and approach complex issues with
                balanced reasoning.
              </p>
              <p>
                Our demonstration academy philosophy brings together foundational general studies, current-affairs
                awareness, guided practice, writing development and supportive academic mentorship.
              </p>
            </div>

            <blockquote className="editorial-pullquote text-xl sm:text-2xl py-2 my-6">
              “Public service begins with understanding people, institutions and responsibility.”
            </blockquote>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
              <div className="bg-[#F8F5ED] border border-[#D8D9D0] p-5 rounded">
                <p className="font-reference text-[11px] uppercase tracking-widest text-[#8D592C] mb-2">
                  Mission
                </p>
                <p className="text-sm text-[#303B3D] leading-relaxed">
                  To showcase structured civil services preparation that encourages conceptual understanding,
                  analytical ability, ethical awareness and responsible learning habits.
                </p>
              </div>
              <div className="bg-[#F8F5ED] border border-[#D8D9D0] p-5 rounded">
                <p className="font-reference text-[11px] uppercase tracking-widest text-[#8D592C] mb-2">
                  Vision
                </p>
                <p className="text-sm text-[#303B3D] leading-relaxed">
                  To represent an inclusive educational environment where aspirants from different backgrounds can
                  explore public service ambitions with knowledge, confidence and purpose.
                </p>
              </div>
            </div>
          </div>

          {/* Right Photography, Architectural Motif & Values */}
          <div className="lg:col-span-6 space-y-6" data-aos="fade-left">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-end">
              <div className="sm:col-span-8">
                <ImageWithFallback
                  src="/assets/images/academy/about-library.jpg"
                  alt="Quiet academic reference library shelves stocked for civil services study"
                  aspectRatio="4 / 3"
                  containerClassName="rounded border border-[#D8D9D0]"
                />
              </div>
              <div className="sm:col-span-4 space-y-4">
                <ImageWithFallback
                  src="/assets/images/upsc/stage-interview.jpg"
                  alt="Mentor and seminar discussion environment"
                  aspectRatio="4 / 3"
                  containerClassName="rounded border border-[#D8D9D0]"
                />
                <div className="bg-[#F8F5ED] border border-[#D8D9D0] p-3 rounded">
                  <CivicArchitectureSvg className="w-full h-auto" />
                </div>
              </div>
            </div>

            <div className="bg-white border border-[#D8D9D0] rounded-md p-6">
              <p className="font-reference text-[11px] uppercase tracking-widest text-[#8D592C] mb-4">
                Academy Values
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {ACADEMY_VALUES.map((val, idx) => (
                  <div
                    key={val}
                    className="border-t border-[#C28B55]/70 pt-2.5 text-sm font-medium text-[#103E46]"
                  >
                    <span className="block font-reference text-[10px] text-[#8D592C]">0{idx + 1}</span>
                    {val}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutAcademy;
