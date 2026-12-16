import React from 'react';
import { ArrowUpRight, Compass, BookOpen, Brain, Scale } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { CivicArchitectureSvg } from '../components/EditorialIllustrations';

const PILLARS = [
  { label: 'Conceptual Understanding', icon: BookOpen },
  { label: 'Administrative Awareness', icon: Compass },
  { label: 'Analytical Practice', icon: Brain },
  { label: 'Ethical Leadership', icon: Scale },
];

export function Hero() {
  return (
    <section
      id="home"
      className="relative bg-[#F8F5ED] border-b border-[#D8D9D0] overflow-hidden"
      aria-labelledby="hero-heading"
    >
      <div className="leo-container pt-8 pb-10 lg:pt-12 lg:pb-14">
        {/* Top Journal Masthead Meta */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-[#D8D9D0]">
          <span className="font-reference text-[11px] uppercase tracking-[0.16em] text-[#8D592C]">
            01 / THE ASPIRANT&apos;S JOURNEY
          </span>
          <span className="font-reference text-[11px] uppercase tracking-[0.12em] text-[#5D6B6E]">
            {BRAND_CONFIG.name} • {BRAND_CONFIG.creativeDirection}
          </span>
        </div>

        {/* Desktop Three-Area Editorial Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 pt-8 lg:pt-12 items-start">
          {/* Area A — Editorial Introduction Index */}
          <aside className="lg:col-span-2 hidden lg:flex flex-col justify-between space-y-8 pt-2">
            <div>
              <p className="font-reference text-[10px] uppercase tracking-[0.18em] text-[#8D592C] mb-4">
                Journal Index
              </p>
              <ul className="space-y-3 border-t border-[#C28B55]/60 pt-4">
                {['CIVIL SERVICES', 'PUBLIC ADMINISTRATION', 'KNOWLEDGE & ETHICS', 'PURPOSEFUL PREPARATION'].map(
                  (item, idx) => (
                    <li
                      key={item}
                      className="font-reference text-[11px] tracking-[0.12em] text-[#303B3D] pb-2.5 border-b border-[#D8D9D0]"
                    >
                      <span className="text-[#C28B55] mr-1.5">0{idx + 1}</span>
                      {item}
                    </li>
                  )
                )}
              </ul>
            </div>

            {/* Subtle Civic Architectural Linework */}
            <div className="pt-4 opacity-85">
              <CivicArchitectureSvg className="w-full h-auto" />
              <p className="font-reference text-[10px] uppercase tracking-wider text-[#5D6B6E] mt-2">
                Fig 1.1 — Civic Institution Motif
              </p>
            </div>
          </aside>

          {/* Area B — Main Hero Statement */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <p className="hero-reveal-1 font-reference text-xs uppercase tracking-[0.18em] text-[#8D592C] mb-4">
              PREPARING MINDS FOR PUBLIC SERVICE
            </p>

            <h1 id="hero-heading" className="hero-reveal-2 hero-headline text-[#20282A] font-bold">
              Your Ambition.
              <span className="block text-[#103E46] mt-1">A Greater Purpose.</span>
            </h1>

            <div className="hero-rule-extend copper-rule my-6 max-w-xs" aria-hidden="true" />

            <p className="hero-reveal-3 font-editorial italic text-xl sm:text-2xl text-[#8A4032]">
              “Prepare to serve. Learn to lead.”
            </p>

            <p className="hero-reveal-3 mt-4 text-base sm:text-[17px] text-[#303B3D] leading-relaxed max-w-xl">
              {BRAND_CONFIG.name} represents a structured civil services preparation experience that brings together
              general studies, analytical thinking, answer writing, current affairs, mentorship and an understanding
              of public service.
            </p>

            <div className="hero-reveal-4 mt-8 flex flex-wrap items-center gap-4">
              <a href="#upsc-pathway" className="btn-primary group">
                <span>Explore UPSC Programmes</span>
                <ArrowUpRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </a>
              <a href="#tnpsc-pathway" className="btn-tnpsc group">
                <span>Explore TNPSC Programmes</span>
                <ArrowUpRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {/* Area C — Dominant Editorial Aspirant Photograph */}
          <div className="lg:col-span-5">
            <div className="hero-photo-clip relative border border-[#D8D9D0] bg-[#F2EDE2] p-2.5 sm:p-3 rounded-sm shadow-sm">
              <ImageWithFallback
                src="/assets/images/hero/hero-aspirant.jpg"
                alt="Civil services aspirant studying reference books and handwritten notes in a sunlit academic library"
                loading="eager"
                fetchPriority="high"
                aspectRatio="4 / 3"
                containerClassName="rounded-[2px]"
              />
              <div className="mt-3 flex items-center justify-between gap-3 px-1">
                <span className="font-reference text-[11px] uppercase tracking-wider text-[#303B3D]">
                  Plate 01 — Structured Study Environment
                </span>
                <span className="font-reference text-[11px] text-[#8D592C]">
                  UPSC • TNPSC
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Hero Bottom Strip — Four Preparation Pillars + Demo Notice */}
        <div className="mt-10 lg:mt-14 pt-6 border-t border-[#D8D9D0] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 items-center">
          <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            {PILLARS.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.label}
                  className="flex items-center gap-3 bg-[#F2EDE2]/75 border border-[#D8D9D0] px-4 py-3 rounded"
                >
                  <Icon className="w-4 h-4 text-[#103E46] shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  <div>
                    <span className="block font-reference text-[10px] text-[#8D592C]">0{index + 1}</span>
                    <span className="text-sm font-semibold text-[#20282A]">{pillar.label}</span>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="lg:col-span-1 flex lg:justify-end">
            <p className="demo-badge w-full lg:w-auto justify-center text-center">
              {BRAND_CONFIG.demonstrationStatus.heroNotice}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
