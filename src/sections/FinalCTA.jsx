import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { CivicArchitectureSvg } from '../components/EditorialIllustrations';

export function FinalCTA() {
  return (
    <section
      id="final-cta"
      className="dark-surface relative bg-[#082B32] text-[#F8F5ED] overflow-hidden border-b border-[#C28B55]/30"
      aria-label="Final Public Service Call to Action"
    >
      <div className="leo-container py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 space-y-6" data-aos="fade-right">
          <p className="font-reference text-xs uppercase tracking-[0.2em] text-[#C28B55]">
            Purposeful Preparation
          </p>
          <h2 className="hero-headline font-bold text-[#F8F5ED]">
            Great Ambitions Begin
            <span className="block text-[#F1E3D2] mt-1">With a Greater Purpose.</span>
          </h2>
          <div className="copper-rule max-w-xs" aria-hidden="true" />
          <p className="text-base sm:text-lg text-[#E2EFF0]/90 leading-relaxed max-w-xl">
            Explore the possibilities of structured preparation, intellectual development, ethical awareness and a
            meaningful journey towards public service.
          </p>
          <p lang="ta" className="tamil-headline text-lg sm:text-xl text-[#C28B55]">
            அறிவை வளர்ப்போம். பொறுப்புடன் முன்னேறுவோம்.
          </p>

          <div className="pt-2 flex flex-wrap gap-4">
            <a href="#enquiry-preview" className="btn-dark-surface group">
              <span>Begin Your Preparation Journey</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href="#programmes"
              className="inline-flex items-center justify-center gap-2 min-h-[50px] px-6 py-3 rounded border border-[#F8F5ED]/40 text-[#F8F5ED] font-semibold text-[15px] hover:bg-[#103E46] transition-colors"
            >
              <span>Explore All Programmes</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-4" data-aos="fade-left">
          <ImageWithFallback
            src="/assets/images/contact/final-cta.jpg"
            alt="Contemporary academic architecture representing purposeful educational preparation"
            aspectRatio="16 / 10"
            containerClassName="rounded border border-[#C28B55]/40"
          />
          <div className="opacity-70">
            <CivicArchitectureSvg className="w-48 h-auto" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default FinalCTA;
