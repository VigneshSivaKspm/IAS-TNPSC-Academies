import React from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { PATHWAY_COMPARISON } from '../data/examCategories';
import { SectionHeading } from '../components/SectionHeading';
import { ImageWithFallback } from '../components/ImageWithFallback';

export function CivilServicesPathways({ onSelectPathway }) {
  const { upsc, tnpsc } = PATHWAY_COMPARISON;

  return (
    <section
      id="pathways"
      className="leo-section bg-[#F8F5ED] border-b border-[#D8D9D0]"
      aria-labelledby="pathways-heading"
    >
      <div className="leo-container">
        <div data-aos="fade-up">
          <SectionHeading
            label="YOUR SERVICE. YOUR JOURNEY."
            heading="Which Path Are You Preparing For?"
            description="Explore two distinct examination preparation journeys designed around different academic interests and public service aspirations."
          />
        </div>

        {/* Two Oversized Asymmetrical Publication Panels */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Pathway A — UPSC Civil Services (Petroleum Teal Panel) */}
          <article
            data-aos="fade-right"
            className="lg:col-span-7 dark-surface bg-[#103E46] text-[#F8F5ED] rounded-md border border-[#082B32] overflow-hidden flex flex-col justify-between"
          >
            <div className="p-7 sm:p-10 space-y-6">
              <div className="flex items-center justify-between gap-4 border-b border-[#F8F5ED]/20 pb-4">
                <span className="font-reference text-xs uppercase tracking-[0.16em] text-[#C28B55]">
                  {upsc.eyebrow}
                </span>
                <span className="font-reference text-[11px] px-2.5 py-1 rounded bg-[#082B32] text-[#E2EFF0] border border-[#C28B55]/30">
                  All-India Focus
                </span>
              </div>

              <h3 className="secondary-heading font-bold text-[#F8F5ED]">{upsc.title}</h3>

              <p className="text-base text-[#E2EFF0]/90 leading-relaxed max-w-2xl">
                {upsc.description}
              </p>

              <div>
                <p className="font-reference text-[11px] uppercase tracking-wider text-[#C28B55] mb-3">
                  Illustrative Preparation Areas
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#F8F5ED]">
                  {upsc.areas.map((area) => (
                    <li key={area} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#C28B55] shrink-0" strokeWidth={1.75} aria-hidden="true" />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2">
                <a
                  href={upsc.ctaHref}
                  onClick={() => onSelectPathway && onSelectPathway('UPSC Civil Services')}
                  className="btn-dark-surface group"
                >
                  <span>{upsc.ctaLabel}</span>
                  <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="px-7 sm:px-10 pb-7 sm:pb-10">
              <ImageWithFallback
                src={upsc.image}
                alt={upsc.imageAlt}
                aspectRatio="16 / 9"
                containerClassName="rounded border border-[#C28B55]/30"
              />
            </div>
          </article>

          {/* Pathway B — TNPSC Examinations (Editorial Paper & Terracotta Panel) */}
          <article
            data-aos="fade-left"
            className="lg:col-span-5 bg-[#F2EDE2] text-[#20282A] rounded-md border border-[#D8D9D0] overflow-hidden flex flex-col justify-between"
          >
            <div className="p-7 sm:p-10 space-y-5">
              <div className="flex items-center justify-between gap-4 border-b border-[#D8D9D0] pb-4">
                <span className="font-reference text-xs uppercase tracking-[0.16em] text-[#8A4032]">
                  {tnpsc.eyebrow}
                </span>
                <span className="font-reference text-[11px] px-2.5 py-1 rounded bg-[#F3E7E1] text-[#8A4032] border border-[#8A4032]/30">
                  Tamil Nadu Focus
                </span>
              </div>

              <h3 className="secondary-heading font-bold text-[#20282A]">{tnpsc.title}</h3>

              <p lang="ta" className="tamil-headline text-base text-[#8A4032]">
                {tnpsc.tamilLine}
              </p>

              <p className="text-base text-[#303B3D] leading-relaxed">{tnpsc.description}</p>

              <div>
                <p className="font-reference text-[11px] uppercase tracking-wider text-[#8D592C] mb-3">
                  Illustrative Preparation Areas
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2 text-sm text-[#20282A]">
                  {tnpsc.areas.map((area) => (
                    <li key={area} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#8A4032] shrink-0" strokeWidth={1.75} aria-hidden="true" />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2">
                <a
                  href={tnpsc.ctaHref}
                  onClick={() => onSelectPathway && onSelectPathway('TNPSC Group I')}
                  className="btn-tnpsc group"
                >
                  <span>{tnpsc.ctaLabel}</span>
                  <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="px-7 sm:px-10 pb-7 sm:pb-10">
              <ImageWithFallback
                src={tnpsc.image}
                alt={tnpsc.imageAlt}
                aspectRatio="4 / 3"
                containerClassName="rounded border border-[#D8D9D0]"
              />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

export default CivilServicesPathways;
