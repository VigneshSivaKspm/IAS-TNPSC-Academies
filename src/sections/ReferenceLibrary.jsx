import React, { useState } from 'react';
import { BookOpen, ArrowUpRight } from 'lucide-react';
import { STUDY_RESOURCES, RESOURCE_DISCLAIMER } from '../data/studyResources';
import { SectionHeading } from '../components/SectionHeading';
import { InformationDialog } from '../components/InformationDialog';
import { DemoNotice } from '../components/DemoNotice';

export function ReferenceLibrary() {
  const [selectedResource, setSelectedResource] = useState(null);

  return (
    <section
      id="study-resources"
      className="leo-section bg-[#F2EDE2] border-b border-[#D8D9D0]"
      aria-label="Study Materials and Reference Library"
    >
      <div className="leo-container">
        <div data-aos="fade-up">
          <SectionHeading
            label="15 / RESOURCES FOR STRUCTURED LEARNING"
            heading="Build Knowledge One Page at a Time."
          />
        </div>

        {/* Ten Illustrative Publication Covers */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {STUDY_RESOURCES.map((res, idx) => {
            const toneClass =
              res.tone === 'copper'
                ? 'resource-book-cover-copper'
                : res.tone === 'paper'
                ? 'resource-book-cover-paper'
                : '';
            const isPaper = res.tone === 'paper';

            return (
              <button
                key={res.id}
                type="button"
                onClick={() => setSelectedResource(res)}
                data-aos="fade-up"
                data-aos-delay={Math.min(idx * 50, 250)}
                className={`resource-book-cover ${toneClass} rounded-sm p-5 pl-7 text-left flex flex-col justify-between min-h-[250px] cursor-pointer`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-reference text-[11px] ${
                        isPaper ? 'text-[#8D592C]' : 'text-[#C28B55]'
                      }`}
                    >
                      ED. {res.number}
                    </span>
                    <BookOpen
                      className={`w-4 h-4 ${isPaper ? 'text-[#103E46]' : 'text-[#C28B55]'}`}
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="font-editorial text-base font-bold leading-snug">{res.title}</h3>
                  <p
                    className={`text-xs leading-relaxed ${
                      isPaper ? 'text-[#303B3D]' : 'text-[#E2EFF0]/85'
                    }`}
                  >
                    {res.purpose}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-current/20 space-y-2">
                  <span
                    className={`block font-reference text-[9.5px] uppercase tracking-widest ${
                      isPaper ? 'text-[#8A4032]' : 'text-[#F1E3D2]'
                    }`}
                  >
                    DEMONSTRATION EDITION
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold">
                    <span>Preview Sample</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        <DemoNotice className="mt-8">{RESOURCE_DISCLAIMER}</DemoNotice>
      </div>

      {/* Resource Preview Dialog */}
      <InformationDialog
        isOpen={Boolean(selectedResource)}
        onClose={() => setSelectedResource(null)}
        eyebrow={selectedResource ? `DEMONSTRATION EDITION • REFERENCE ${selectedResource.number}` : ''}
        title={selectedResource?.title || ''}
      >
        {selectedResource && (
          <div className="space-y-6">
            <div>
              <h4 className="font-reference text-xs uppercase tracking-wider text-[#8D592C] mb-1">
                Educational Purpose
              </h4>
              <p className="text-base text-[#20282A]">{selectedResource.purpose}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="bg-[#F2EDE2] p-4 rounded border border-[#D8D9D0]">
                <h4 className="font-reference text-xs uppercase tracking-wider text-[#8D592C] mb-2.5">
                  Illustrative Table of Contents
                </h4>
                <ul className="space-y-1.5 text-sm text-[#20282A]">
                  {selectedResource.toc.map((chapter) => (
                    <li key={chapter}>{chapter}</li>
                  ))}
                </ul>
              </div>

              <div className="bg-[#F2EDE2] p-4 rounded border border-[#D8D9D0]">
                <h4 className="font-reference text-xs uppercase tracking-wider text-[#8D592C] mb-2.5">
                  Relevant Learning Areas
                </h4>
                <ul className="space-y-1.5 text-sm text-[#103E46] font-medium">
                  {selectedResource.learningAreas.map((area) => (
                    <li key={area}>• {area}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="bg-white border border-[#D8D9D0] p-5 rounded">
              <span className="block font-reference text-[10.5px] uppercase tracking-wider text-[#8A4032] mb-2">
                Original Sample Page Excerpt
              </span>
              <p className="font-editorial text-base text-[#20282A] leading-relaxed">
                {selectedResource.samplePage}
              </p>
            </div>

            <DemoNotice>{RESOURCE_DISCLAIMER}</DemoNotice>
          </div>
        )}
      </InformationDialog>
    </section>
  );
}

export default ReferenceLibrary;
