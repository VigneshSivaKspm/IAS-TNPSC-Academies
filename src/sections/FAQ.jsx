import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { FAQS } from '../data/faqs';
import { SectionHeading } from '../components/SectionHeading';

export function FAQ() {
  const [openId, setOpenId] = useState(FAQS[0].id);

  return (
    <section
      id="faq"
      className="leo-section bg-[#F8F5ED] border-b border-[#D8D9D0]"
      aria-label="Frequently Asked Questions"
    >
      <div className="leo-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5" data-aos="fade-right">
            <SectionHeading
              label="28 / CLARITY BEFORE PREPARATION"
              heading="Questions Every Aspirant May Have."
              description="Transparent explanations regarding demonstration scope, UPSC and TNPSC distinctions, language awareness and verification responsibilities."
            />
          </div>

          <div className="lg:col-span-7 divide-y divide-[#D8D9D0] border-t border-b border-[#D8D9D0]" data-aos="fade-left">
            {FAQS.map((faq, idx) => {
              const isOpen = openId === faq.id;
              const panelId = `faq-panel-${faq.id}`;
              return (
                <div key={faq.id} className="py-1">
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenId(isOpen ? null : faq.id)}
                      className="w-full py-4 flex items-center justify-between gap-4 text-left cursor-pointer min-h-[52px]"
                    >
                      <span className="font-editorial text-base sm:text-lg font-bold text-[#20282A]">
                        <span className="font-reference text-xs text-[#8D592C] mr-3">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        {faq.question}
                      </span>
                      <span className="w-8 h-8 rounded border border-[#D8D9D0] bg-white inline-flex items-center justify-center shrink-0 text-[#103E46]">
                        {isOpen ? (
                          <Minus className="w-4 h-4" aria-hidden="true" />
                        ) : (
                          <Plus className="w-4 h-4" aria-hidden="true" />
                        )}
                      </span>
                    </button>
                  </h3>
                  {isOpen && (
                    <div
                      id={panelId}
                      className="pb-5 pl-8 pr-4 text-sm sm:text-base text-[#303B3D] leading-relaxed"
                    >
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default FAQ;
