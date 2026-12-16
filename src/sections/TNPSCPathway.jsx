import React from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { TNPSC_PATHWAY } from '../data/tnpscPathway';
import { SectionHeading } from '../components/SectionHeading';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { DemoNotice } from '../components/DemoNotice';

export function TNPSCPathway({ onExploreCategory }) {
  return (
    <section
      id="tnpsc-pathway"
      className="leo-section bg-[#F3E7E1]/65 border-b border-[#D8D9D0]"
      aria-label="TNPSC Examination Pathway"
    >
      <div className="leo-container">
        <div data-aos="fade-up">
          <SectionHeading
            label={TNPSC_PATHWAY.sectionLabel}
            heading={TNPSC_PATHWAY.heading}
            tamilHeading={TNPSC_PATHWAY.tamilHeadline}
            description={TNPSC_PATHWAY.description}
          />
        </div>

        {/* Three Vertically Stacked Editorial Examination Panels */}
        <div className="mt-12 space-y-8">
          {TNPSC_PATHWAY.categories.map((cat, idx) => (
            <article
              key={cat.id}
              data-aos="fade-up"
              data-aos-delay={idx * 90}
              className="bg-[#F8F5ED] border border-[#D8D9D0] rounded-md overflow-hidden grid grid-cols-1 lg:grid-cols-12"
            >
              {/* Left Content */}
              <div className="lg:col-span-7 p-6 sm:p-9 flex flex-col justify-between space-y-5">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D8D9D0] pb-4">
                    <div className="flex items-center gap-3">
                      <span
                        className="font-editorial text-3xl font-bold"
                        style={{ color: cat.categoryColor }}
                      >
                        {cat.reference}
                      </span>
                      <div>
                        <h3 className="programme-heading font-bold text-[#20282A]">{cat.name}</h3>
                        <p lang="ta" className="tamil-text text-sm font-medium text-[#8A4032]">
                          {cat.tamilLabel}
                        </p>
                      </div>
                    </div>
                    <span
                      className="font-reference text-[11px] uppercase tracking-wider px-3 py-1 rounded text-white"
                      style={{ backgroundColor: cat.categoryColor }}
                    >
                      Illustrative Pathway
                    </span>
                  </div>

                  <p className="mt-4 text-base text-[#303B3D] leading-relaxed">{cat.description}</p>

                  <div className="mt-5">
                    <p className="font-reference text-[11px] uppercase tracking-wider text-[#8D592C] mb-3">
                      Illustrative Preparation Focus
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#20282A]">
                      {cat.focusAreas.map((area) => (
                        <li key={area} className="flex items-start gap-2">
                          <CheckCircle2
                            className="w-4 h-4 shrink-0 mt-0.5"
                            style={{ color: cat.categoryColor }}
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                          <span>{area}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-2">
                  <a
                    href="#programmes"
                    onClick={() => onExploreCategory && onExploreCategory('TNPSC')}
                    className="btn-tnpsc group"
                  >
                    <span>{cat.ctaLabel}</span>
                    <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Right Photography */}
              <div className="lg:col-span-5 p-4 sm:p-6 bg-[#F2EDE2] border-t lg:border-t-0 lg:border-l border-[#D8D9D0] flex items-center">
                <ImageWithFallback
                  src={cat.image}
                  alt={cat.imageAlt}
                  aspectRatio="4 / 3"
                  containerClassName="w-full rounded border border-[#D8D9D0]"
                />
              </div>
            </article>
          ))}
        </div>

        <DemoNotice className="mt-8">{TNPSC_PATHWAY.notice}</DemoNotice>
      </div>
    </section>
  );
}

export default TNPSCPathway;
