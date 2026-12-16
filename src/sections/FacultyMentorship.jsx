import React, { useState } from 'react';
import {
  DIRECTOR_PROFILE,
  FACULTY_PROFILES,
  FACULTY_CATEGORIES,
  FACULTY_NOTICE,
} from '../data/faculty';
import { SectionHeading } from '../components/SectionHeading';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { DemoNotice } from '../components/DemoNotice';

export function FacultyMentorship() {
  const [selectedCategory, setSelectedCategory] = useState('All Faculty');

  const visibleFaculty =
    selectedCategory === 'All Faculty'
      ? FACULTY_PROFILES
      : FACULTY_PROFILES.filter((f) => f.category === selectedCategory);

  return (
    <section
      id="faculty"
      className="leo-section bg-[#F2EDE2] border-b border-[#D8D9D0]"
      aria-label="Faculty and Mentorship"
    >
      <div className="leo-container space-y-12">
        <div data-aos="fade-up">
          <SectionHeading
            label="19 / LEARN THROUGH GUIDANCE"
            heading={'Different Perspectives.\nA Shared Commitment to Learning.'}
          />
        </div>

        {/* Prominent Academic Director Feature */}
        <article
          data-aos="fade-up"
          className="bg-white border border-[#D8D9D0] rounded-md overflow-hidden grid grid-cols-1 lg:grid-cols-12"
        >
          <div className="lg:col-span-4 bg-[#E2EFF0] p-4 sm:p-6 flex items-center">
            <ImageWithFallback
              src={DIRECTOR_PROFILE.image}
              alt={DIRECTOR_PROFILE.imageAlt}
              aspectRatio="4 / 5"
              containerClassName="w-full rounded border border-[#D8D9D0]"
            />
          </div>

          <div className="lg:col-span-8 p-6 sm:p-10 flex flex-col justify-between space-y-6">
            <div>
              <span className="font-reference text-xs uppercase tracking-widest text-[#8D592C]">
                Academic Leadership — Fictional Demonstration Profile
              </span>
              <h3 className="secondary-heading font-bold text-[#103E46] mt-1">
                {DIRECTOR_PROFILE.name}
              </h3>
              <p className="text-sm font-semibold text-[#8A4032]">{DIRECTOR_PROFILE.role}</p>

              <div className="mt-5 space-y-3 font-editorial italic text-base sm:text-lg text-[#20282A] border-l-2 border-[#C28B55] pl-5">
                {DIRECTOR_PROFILE.message.map((para, idx) => (
                  <p key={idx}>“{para}”</p>
                ))}
              </div>
            </div>

            <div>
              <p className="font-reference text-[11px] uppercase tracking-wider text-[#8D592C] mb-2.5">
                Illustrative Focus Areas
              </p>
              <div className="flex flex-wrap gap-2">
                {DIRECTOR_PROFILE.focusAreas.map((area) => (
                  <span
                    key={area}
                    className="text-xs font-medium px-3 py-1.5 rounded bg-[#F8F5ED] border border-[#D8D9D0] text-[#103E46]"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </article>

        {/* Faculty Category Filtering */}
        <div className="space-y-6">
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter faculty profiles by subject category"
          >
            {FACULTY_CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(cat)}
                  className={`min-h-[42px] px-3.5 py-1.5 rounded text-xs sm:text-sm font-medium border cursor-pointer transition-colors ${
                    isSelected
                      ? 'bg-[#103E46] text-white border-[#103E46]'
                      : 'bg-white text-[#303B3D] border-[#D8D9D0] hover:border-[#103E46]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Editorial Faculty Directory */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleFaculty.map((fac, idx) => (
              <article
                key={fac.id}
                data-aos="fade-up"
                data-aos-delay={Math.min(idx * 50, 200)}
                className="bg-white border border-[#D8D9D0] rounded-md overflow-hidden flex flex-col"
              >
                <div className="p-5 flex items-center gap-4 border-b border-[#D8D9D0] bg-[#F8F5ED]/60">
                  <div className="w-16 h-20 shrink-0">
                    <ImageWithFallback
                      src={fac.image}
                      alt={fac.imageAlt}
                      aspectRatio="4 / 5"
                      containerClassName="rounded border border-[#D8D9D0]"
                    />
                  </div>
                  <div className="min-w-0">
                    <span className="font-reference text-[10px] uppercase tracking-wider text-[#8D592C]">
                      Mentor {fac.number} • {fac.category}
                    </span>
                    <h4 className="font-editorial text-lg font-bold text-[#103E46] truncate">
                      {fac.name}
                    </h4>
                    <p className="text-xs text-[#303B3D]">{fac.role}</p>
                  </div>
                </div>

                <div className="p-5 space-y-2">
                  <p className="font-reference text-[10.5px] uppercase tracking-wider text-[#5D6B6E]">
                    Subject Focus
                  </p>
                  <ul className="space-y-1 text-sm text-[#20282A]">
                    {fac.focus.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>

        <DemoNotice>{FACULTY_NOTICE}</DemoNotice>
      </div>
    </section>
  );
}

export default FacultyMentorship;
