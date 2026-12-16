import React from 'react';
import { ClipboardList, ArrowUpRight, ShieldAlert } from 'lucide-react';
import { ENROLMENT_DATA } from '../data/enrolment';
import { SectionHeading } from '../components/SectionHeading';

export function EnrolmentInformation() {
  return (
    <section
      id="enrolment-guide"
      className="leo-section bg-[#F8F5ED] border-b border-[#D8D9D0]"
      aria-label="Course Enrolment and Examination Awareness"
    >
      <div className="leo-container space-y-12">
        <div data-aos="fade-up" className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            label={ENROLMENT_DATA.sectionLabel}
            heading={ENROLMENT_DATA.heading}
          />
          <a href="#enquiry-preview" className="btn-primary shrink-0">
            <span>Preview Course Enquiry</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        {/* Five Illustrative Enrolment Stages */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {ENROLMENT_DATA.stages.map((st, idx) => (
            <div
              key={st.number}
              data-aos="fade-up"
              data-aos-delay={idx * 60}
              className="bg-[#F2EDE2] border border-[#D8D9D0] p-5 rounded-md space-y-2"
            >
              <span className="font-reference text-xs text-[#8D592C] font-semibold">
                STAGE {st.number}
              </span>
              <h3 className="font-editorial text-lg font-bold text-[#103E46]">{st.title}</h3>
              <p className="text-sm text-[#303B3D] leading-relaxed">{st.description}</p>
            </div>
          ))}
        </div>

        {/* Structured Verification Checklist */}
        <div className="bg-white border border-[#D8D9D0] rounded-md p-6 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D8D9D0] pb-4">
            <div className="flex items-center gap-2.5">
              <ClipboardList className="w-5 h-5 text-[#8A4032]" aria-hidden="true" />
              <h3 className="font-editorial text-xl font-bold text-[#20282A]">
                Examination Awareness Verification Checklist
              </h3>
            </div>
            <span className="font-reference text-xs text-[#8D592C]">
              Verify Directly With Official Authorities
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {ENROLMENT_DATA.checklist.map((item, idx) => (
              <div
                key={item}
                className="bg-[#F8F5ED] border border-[#D8D9D0] px-4 py-3 rounded text-sm font-medium text-[#20282A] flex items-center gap-2.5"
              >
                <span className="font-reference text-[10px] text-[#C28B55] font-bold">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span>{item}</span>
              </div>
            ))}
          </div>

          <div className="flex items-start gap-2.5 text-xs sm:text-sm text-[#303B3D] bg-[#F3E7E1] border border-[#8A4032]/30 p-4 rounded">
            <ShieldAlert className="w-4 h-4 text-[#8A4032] shrink-0 mt-0.5" aria-hidden="true" />
            <p>{ENROLMENT_DATA.checklistNote}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default EnrolmentInformation;
