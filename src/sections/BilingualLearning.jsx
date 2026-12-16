import React from 'react';
import { Languages } from 'lucide-react';
import { BILINGUAL_LEARNING } from '../data/bilingualTerminology';
import { SectionHeading } from '../components/SectionHeading';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { DemoNotice } from '../components/DemoNotice';

export function BilingualLearning() {
  return (
    <section
      id="bilingual-learning"
      className="leo-section bg-[#F8F5ED] border-b border-[#D8D9D0]"
      aria-label="Tamil and English Medium Learning Support"
    >
      <div className="leo-container">
        <div data-aos="fade-up">
          <SectionHeading
            label={BILINGUAL_LEARNING.sectionLabel}
            heading={BILINGUAL_LEARNING.heading}
            tamilHeading={BILINGUAL_LEARNING.tamilStatement}
            description={BILINGUAL_LEARNING.description}
          />
        </div>

        {/* Three Learning Support Categories */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {BILINGUAL_LEARNING.categories.map((cat, idx) => (
            <article
              key={cat.id}
              data-aos="fade-up"
              data-aos-delay={idx * 80}
              className="bg-white border border-[#D8D9D0] rounded-md overflow-hidden flex flex-col"
            >
              <ImageWithFallback src={cat.image} alt={cat.imageAlt} aspectRatio="16 / 10" />
              <div className="p-6 space-y-2 flex-1">
                <span className="font-reference text-[11px] uppercase tracking-wider text-[#8D592C]">
                  {cat.subtitle}
                </span>
                <h3 className="font-editorial text-xl font-bold text-[#103E46]">{cat.title}</h3>
                <p className="text-sm text-[#303B3D] leading-relaxed">{cat.description}</p>
              </div>
            </article>
          ))}
        </div>

        {/* Sample Bilingual Academic Terminology */}
        <div
          data-aos="fade-up"
          className="mt-12 bg-[#F2EDE2] border border-[#D8D9D0] rounded-md p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D8D9D0] pb-4 mb-6">
            <div className="flex items-center gap-2.5">
              <Languages className="w-5 h-5 text-[#8A4032]" aria-hidden="true" />
              <h3 className="font-editorial text-xl font-bold text-[#20282A]">
                Sample Bilingual Academic Terminology
              </h3>
            </div>
            <span className="font-reference text-xs text-[#8D592C]">
              English ↔ தமிழ் Conceptual Glossary
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
            {BILINGUAL_LEARNING.terminology.map((term) => (
              <div
                key={term.english}
                className="bg-white border border-[#D8D9D0] p-4 rounded flex flex-col justify-between"
              >
                <span className="font-reference text-[10px] uppercase tracking-wider text-[#5D6B6E]">
                  {term.domain}
                </span>
                <p className="font-semibold text-[#103E46] text-base mt-1">{term.english}</p>
                <p lang="ta" className="tamil-text text-base font-medium text-[#8A4032] mt-1">
                  {term.tamil}
                </p>
              </div>
            ))}
          </div>
        </div>

        <DemoNotice className="mt-8">{BILINGUAL_LEARNING.notice}</DemoNotice>
      </div>
    </section>
  );
}

export default BilingualLearning;
