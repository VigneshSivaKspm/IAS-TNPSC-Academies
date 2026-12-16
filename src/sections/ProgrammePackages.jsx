import React from 'react';
import { Check, ArrowUpRight } from 'lucide-react';
import { PACKAGES, PRICING_DISCLAIMER } from '../data/packages';
import { SectionHeading } from '../components/SectionHeading';
import { DemoNotice } from '../components/DemoNotice';

export function ProgrammePackages({ onSelectPackage }) {
  return (
    <section
      id="programme-packages"
      className="leo-section bg-[#F8F5ED] border-b border-[#D8D9D0]"
      aria-label="Illustrative Programme Packages"
    >
      <div className="leo-container space-y-12">
        <div data-aos="fade-up">
          <SectionHeading
            label="18 / CHOOSE YOUR PREPARATION JOURNEY"
            heading="Clear Options. Informed Decisions."
          />
        </div>

        {/* Individual Programme Package Summaries */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {PACKAGES.map((pkg, idx) => (
            <article
              key={pkg.id}
              data-aos="fade-up"
              data-aos-delay={Math.min(idx * 70, 280)}
              className={`rounded-md p-6 sm:p-8 flex flex-col justify-between border ${
                pkg.prominent
                  ? 'dark-surface bg-[#103E46] text-[#F8F5ED] border-[#082B32] lg:col-span-2 shadow-md'
                  : 'bg-white text-[#20282A] border-[#D8D9D0]'
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-current/15 pb-4">
                  <span
                    className={`font-reference text-xs uppercase tracking-wider ${
                      pkg.prominent ? 'text-[#C28B55]' : 'text-[#8D592C]'
                    }`}
                  >
                    Illustrative Duration: {pkg.duration}
                  </span>
                  <span
                    className={`font-reference text-[10.5px] uppercase px-2.5 py-0.5 rounded ${
                      pkg.prominent
                        ? 'bg-[#082B32] text-[#F1E3D2] border border-[#C28B55]/40'
                        : 'bg-[#F2EDE2] text-[#303B3D]'
                    }`}
                  >
                    Demo Fee Structure
                  </span>
                </div>

                <h3 className="programme-heading font-bold mt-4">{pkg.title}</h3>
                <p
                  className={`font-editorial text-xl sm:text-2xl font-bold mt-2 ${
                    pkg.prominent ? 'text-[#F1E3D2]' : 'text-[#103E46]'
                  }`}
                >
                  {pkg.price}
                </p>

                <ul className="mt-6 space-y-2.5 text-sm">
                  {pkg.inclusions.map((inc) => (
                    <li key={inc} className="flex items-start gap-2.5">
                      <Check
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          pkg.prominent ? 'text-[#C28B55]' : 'text-[#103E46]'
                        }`}
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 mt-6 border-t border-current/15">
                <a
                  href="#enquiry-preview"
                  onClick={() => onSelectPackage && onSelectPackage(pkg)}
                  className={pkg.prominent ? 'btn-dark-surface' : 'btn-primary'}
                >
                  <span>{pkg.ctaLabel}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Editorial Comparison Table */}
        <div className="bg-[#F2EDE2] border border-[#D8D9D0] rounded-md overflow-hidden">
          <div className="px-6 py-4 border-b border-[#D8D9D0]">
            <h3 className="font-editorial text-lg font-bold text-[#20282A]">
              Editorial Programme Comparison Summary
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#D8D9D0] bg-[#F8F5ED]">
                  <th className="py-3 px-6 font-reference text-xs uppercase tracking-wider text-[#8D592C]">
                    Package
                  </th>
                  <th className="py-3 px-6 font-reference text-xs uppercase tracking-wider text-[#8D592C]">
                    Illustrative Duration
                  </th>
                  <th className="py-3 px-6 font-reference text-xs uppercase tracking-wider text-[#8D592C]">
                    Indicative Demo Fee
                  </th>
                  <th className="py-3 px-6 font-reference text-xs uppercase tracking-wider text-[#8D592C]">
                    Primary Focus
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D8D9D0] bg-white">
                {PACKAGES.map((pkg) => (
                  <tr key={pkg.id}>
                    <td className="py-3.5 px-6 font-semibold text-[#103E46]">{pkg.title}</td>
                    <td className="py-3.5 px-6 text-[#303B3D]">{pkg.duration}</td>
                    <td className="py-3.5 px-6 font-medium text-[#20282A]">{pkg.price}</td>
                    <td className="py-3.5 px-6 text-[#5D6B6E]">{pkg.inclusions.slice(0, 3).join(', ')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <DemoNotice>{PRICING_DISCLAIMER}</DemoNotice>
      </div>
    </section>
  );
}

export default ProgrammePackages;
