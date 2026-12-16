import React, { useState } from 'react';
import { PenLine } from 'lucide-react';
import { ANSWER_WRITING_DATA } from '../data/answerWriting';
import { SectionHeading } from '../components/SectionHeading';
import { DemoNotice } from '../components/DemoNotice';

export function AnswerWritingStudio() {
  const [selectedAnnotationId, setSelectedAnnotationId] = useState('intro');
  const { sampleQuestion } = ANSWER_WRITING_DATA;

  const activeAnnotation =
    sampleQuestion.annotations.find((a) => a.id === selectedAnnotationId) ||
    sampleQuestion.annotations[0];

  return (
    <section
      id="answer-writing"
      className="leo-section bg-[#F8F5ED] border-b border-[#D8D9D0]"
      aria-label="Main Examination Answer-Writing Studio"
    >
      <div className="leo-container">
        <div data-aos="fade-up">
          <SectionHeading
            label={ANSWER_WRITING_DATA.sectionLabel}
            heading={ANSWER_WRITING_DATA.heading}
            description={ANSWER_WRITING_DATA.description}
          />
        </div>

        {/* Five Answer-Writing Stages */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {ANSWER_WRITING_DATA.stages.map((stage, idx) => (
            <div
              key={stage.id}
              data-aos="fade-up"
              data-aos-delay={idx * 60}
              className="bg-[#F2EDE2] border border-[#D8D9D0] p-5 rounded flex flex-col justify-between"
            >
              <div>
                <span className="font-reference text-xs text-[#8A4032] font-semibold">
                  STAGE {stage.number}
                </span>
                <h3 className="font-editorial text-lg font-bold text-[#20282A] mt-1">
                  {stage.title}
                </h3>
                <p className="text-sm text-[#303B3D] mt-2 leading-relaxed">{stage.description}</p>
              </div>
              <p className="text-xs text-[#5D6B6E] mt-4 pt-3 border-t border-[#D8D9D0]">
                {stage.tip}
              </p>
            </div>
          ))}
        </div>

        {/* Interactive Answer-Writing Studio — Ruled Paper + Selectable Annotations */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Ruled Answer Sheet */}
          <div className="lg:col-span-7 ruled-answer-sheet rounded-md overflow-hidden" data-aos="fade-right">
            <div className="bg-[#103E46] text-[#F8F5ED] px-6 py-4 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <PenLine className="w-4 h-4 text-[#C28B55]" aria-hidden="true" />
                <span className="font-reference text-[11px] uppercase tracking-widest">
                  The Answer Architect — Sample Sheet
                </span>
              </div>
              <span className="font-reference text-[10.5px] text-[#F1E3D2]">
                Unscored Illustrative Outline
              </span>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div className="border-b-2 border-[#C28B55]/50 pb-4">
                <p className="font-reference text-[10.5px] uppercase tracking-wider text-[#8D592C]">
                  {sampleQuestion.reference}
                </p>
                <h3 className="font-editorial text-lg sm:text-xl font-bold text-[#20282A] mt-1">
                  Q. “{sampleQuestion.question}”
                </h3>
              </div>

              <div className="ruled-answer-margin pl-4 sm:pl-6 space-y-5">
                {sampleQuestion.annotations.map((block) => {
                  const isActive = block.id === selectedAnnotationId;
                  return (
                    <div
                      key={block.id}
                      onClick={() => setSelectedAnnotationId(block.id)}
                      className={`p-4 rounded transition-colors cursor-pointer border ${
                        isActive
                          ? 'bg-[#E2EFF0]/70 border-[#103E46]'
                          : 'bg-white/75 border-transparent hover:border-[#D8D9D0]'
                      }`}
                    >
                      <span className="font-reference text-[10.5px] uppercase tracking-wider text-[#8A4032] font-semibold block mb-1.5">
                        {block.label}
                      </span>
                      {block.text && (
                        <p className="text-sm sm:text-base text-[#20282A] leading-relaxed">
                          {block.text}
                        </p>
                      )}
                      {block.points && (
                        <ul className="space-y-1.5 text-sm sm:text-base text-[#20282A] list-disc pl-5">
                          {block.points.map((pt) => (
                            <li key={pt}>{pt}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Annotation Selector & Writing Guidance */}
          <div className="lg:col-span-5 space-y-5" data-aos="fade-left">
            <div className="bg-[#F2EDE2] border border-[#D8D9D0] rounded-md p-6 space-y-4">
              <p className="font-reference text-xs uppercase tracking-widest text-[#8D592C]">
                Select Answer Component
              </p>

              <div className="flex flex-wrap gap-2" role="tablist" aria-label="Answer sheet annotations">
                {sampleQuestion.annotations.map((ann) => {
                  const isSelected = ann.id === selectedAnnotationId;
                  return (
                    <button
                      key={ann.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setSelectedAnnotationId(ann.id)}
                      className={`min-h-[44px] px-4 py-2 rounded text-sm font-medium cursor-pointer border transition-colors ${
                        isSelected
                          ? 'bg-[#8A4032] text-white border-[#8A4032]'
                          : 'bg-white text-[#20282A] border-[#D8D9D0] hover:border-[#8A4032]'
                      }`}
                    >
                      {ann.label}
                    </button>
                  );
                })}
              </div>

              <div className="bg-white border border-[#D8D9D0] rounded p-5 space-y-2" role="tabpanel">
                <p className="font-reference text-[11px] uppercase tracking-wider text-[#103E46]">
                  {activeAnnotation.stageRef}
                </p>
                <h4 className="font-editorial text-lg font-bold text-[#20282A]">
                  {activeAnnotation.label} Annotation
                </h4>
                <p className="text-sm sm:text-base text-[#303B3D] leading-relaxed">
                  {activeAnnotation.commentary}
                </p>
              </div>
            </div>

            <DemoNotice>{ANSWER_WRITING_DATA.disclaimer}</DemoNotice>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AnswerWritingStudio;
