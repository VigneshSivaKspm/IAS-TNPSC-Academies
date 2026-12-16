import React, { useState } from 'react';
import { OPTIONAL_SUBJECTS, OPTIONAL_DISCLAIMER } from '../data/optionalSubjects';
import { ESSAY_PRINCIPLES, SAMPLE_ESSAY_TOPICS } from '../data/essayTopics';
import { SectionHeading } from '../components/SectionHeading';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { DemoNotice } from '../components/DemoNotice';

export function OptionalSubjectsAndEssay() {
  const [selectedId, setSelectedId] = useState(OPTIONAL_SUBJECTS[0].id);
  const activeSubject = OPTIONAL_SUBJECTS.find((s) => s.id === selectedId) || OPTIONAL_SUBJECTS[0];

  return (
    <section
      id="optional-essay"
      className="leo-section bg-[#F2EDE2] border-b border-[#D8D9D0]"
      aria-label="Optional Subject and Essay Preparation"
    >
      <div className="leo-container space-y-14">
        <div data-aos="fade-up">
          <SectionHeading
            label="11 / DEVELOPING DEPTH OF UNDERSTANDING"
            heading="Explore Ideas. Develop Perspectives."
          />
        </div>

        {/* Part A — Optional Subject Awareness */}
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D8D9D0] pb-3">
            <h3 className="secondary-heading font-bold text-[#103E46]">
              Part A — Optional Subject Awareness
            </h3>
            <span className="font-reference text-xs text-[#8D592C]">
              Six Illustrative Academic Disciplines
            </span>
          </div>

          <div className="flex flex-wrap gap-2.5" role="tablist" aria-label="Optional subject categories">
            {OPTIONAL_SUBJECTS.map((subj) => {
              const isSelected = subj.id === selectedId;
              return (
                <button
                  key={subj.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(subj.id)}
                  className={`min-h-[44px] px-4 py-2 rounded text-sm font-medium cursor-pointer border transition-colors ${
                    isSelected
                      ? 'bg-[#103E46] text-[#F8F5ED] border-[#103E46]'
                      : 'bg-white text-[#20282A] border-[#D8D9D0] hover:border-[#103E46]'
                  }`}
                >
                  {subj.name}
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            className="bg-white border border-[#D8D9D0] rounded-md p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            <div className="lg:col-span-7 space-y-4">
              <span className="font-reference text-xs uppercase tracking-widest text-[#8D592C]">
                Illustrative Academic Discipline
              </span>
              <h4 className="programme-heading font-bold text-[#20282A]">{activeSubject.name}</h4>
              <p className="text-base text-[#303B3D] leading-relaxed">{activeSubject.focus}</p>

              <div>
                <p className="font-reference text-[11px] uppercase tracking-wider text-[#8D592C] mb-2.5">
                  Illustrative Learning Areas
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {activeSubject.learningAreas.map((area) => (
                    <div
                      key={area}
                      className="bg-[#F8F5ED] border border-[#D8D9D0] px-3.5 py-2 rounded text-sm text-[#103E46]"
                    >
                      {area}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <ImageWithFallback
                src={activeSubject.image}
                alt={activeSubject.imageAlt}
                aspectRatio="4 / 3"
                containerClassName="rounded border border-[#D8D9D0]"
              />
            </div>
          </div>

          <DemoNotice>{OPTIONAL_DISCLAIMER}</DemoNotice>
        </div>

        {/* Part B — Essay Preparation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-4 border-t border-[#D8D9D0]">
          <div className="lg:col-span-7 space-y-5">
            <h3 className="secondary-heading font-bold text-[#103E46]">Part B — Essay Preparation</h3>
            <p className="text-sm sm:text-base text-[#303B3D]">
              Six foundational principles guiding coherent, balanced long-form essay composition.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {ESSAY_PRINCIPLES.map((pr) => (
                <div key={pr.number} className="bg-[#F8F5ED] border border-[#D8D9D0] p-4 rounded">
                  <span className="font-reference text-[11px] text-[#8D592C] font-semibold">
                    PRINCIPLE {pr.number}
                  </span>
                  <h4 className="font-editorial text-base font-bold text-[#20282A] mt-1">{pr.title}</h4>
                  <p className="text-xs sm:text-sm text-[#303B3D] mt-1 leading-relaxed">{pr.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-white border border-[#D8D9D0] rounded-md p-6 sm:p-8 space-y-4">
            <span className="font-reference text-xs uppercase tracking-widest text-[#8A4032]">
              Sample Educational Essay Prompts
            </span>
            <p className="text-xs text-[#5D6B6E]">
              Original thematic topics for academic reflection — not predicted examination questions.
            </p>
            <ul className="divide-y divide-[#D8D9D0]">
              {SAMPLE_ESSAY_TOPICS.map((topic, idx) => (
                <li key={topic} className="py-3 flex items-start gap-3">
                  <span className="font-reference text-xs text-[#C28B55] font-semibold mt-0.5">
                    0{idx + 1}
                  </span>
                  <span className="font-editorial text-base text-[#20282A]">{topic}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default OptionalSubjectsAndEssay;
