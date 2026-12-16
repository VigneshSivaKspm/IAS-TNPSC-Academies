import React, { useState } from 'react';
import { ClipboardCheck, ChevronLeft, ChevronRight, Eye, EyeOff } from 'lucide-react';
import {
  PRACTICE_FORMATS,
  PRACTICE_QUESTIONS,
  PRACTICE_DISCLAIMER,
} from '../data/practiceQuestions';
import { SectionHeading } from '../components/SectionHeading';
import { DemoNotice } from '../components/DemoNotice';

export function PrelimsPractice() {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [showExplanation, setShowExplanation] = useState(false);

  const currentQuestion = PRACTICE_QUESTIONS[questionIndex];

  const handleSelectQuestion = (idx) => {
    setQuestionIndex(idx);
    setShowExplanation(false);
  };

  return (
    <section
      id="prelims-practice"
      className="leo-section bg-[#E2EFF0]/45 border-b border-[#D8D9D0]"
      aria-label="Preliminary Examination Practice Showcase"
    >
      <div className="leo-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Formats Overview */}
          <div className="lg:col-span-5 space-y-6" data-aos="fade-right">
            <SectionHeading
              label="10 / CONCEPTS INTO PRACTICE"
              heading={'Practise Understanding,\nNot Just Remembering.'}
            />
            <p className="text-base text-[#303B3D] leading-relaxed">
              The Prelims Practice Desk demonstrates how objective-question familiarity, quantitative aptitude and
              conceptual clarity work together without scoreboards or ranking pressure.
            </p>

            <div>
              <p className="font-reference text-[11px] uppercase tracking-widest text-[#8D592C] mb-3">
                Six Illustrative Practice Formats
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {PRACTICE_FORMATS.map((fmt, idx) => (
                  <div
                    key={fmt}
                    className="bg-white border border-[#D8D9D0] px-3.5 py-2.5 rounded text-sm font-medium text-[#103E46] flex items-center gap-2"
                  >
                    <span className="font-reference text-[10px] text-[#8D592C]">0{idx + 1}</span>
                    <span>{fmt}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Static Examination Preview */}
          <div className="lg:col-span-7 space-y-5" data-aos="fade-left">
            <div className="bg-white border border-[#D8D9D0] rounded-md overflow-hidden shadow-xs">
              <div className="bg-[#082B32] text-[#F8F5ED] px-6 py-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <ClipboardCheck className="w-4 h-4 text-[#C28B55]" aria-hidden="true" />
                  <span className="font-reference text-xs uppercase tracking-wider">
                    The Prelims Practice Desk
                  </span>
                </div>
                <span className="font-reference text-[11px] text-[#F1E3D2]">
                  Static Demonstration Preview • No Scoring
                </span>
              </div>

              <div className="p-6 sm:p-8 space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D8D9D0] pb-3">
                  <span className="font-reference text-xs text-[#8D592C]">
                    {currentQuestion.reference} • {currentQuestion.category}
                  </span>
                  <span className="font-reference text-xs text-[#5D6B6E]">
                    Sample {questionIndex + 1} of {PRACTICE_QUESTIONS.length}
                  </span>
                </div>

                <h3 className="font-editorial text-xl sm:text-2xl font-bold text-[#20282A] leading-snug">
                  {currentQuestion.question}
                </h3>

                {/* Read-Only Answer Options */}
                <div className="space-y-2.5" aria-label="Read-only sample answer options">
                  {currentQuestion.options.map((opt) => {
                    const highlightReference = showExplanation && opt.isReferenceAnswer;
                    return (
                      <div
                        key={opt.label}
                        className={`p-3.5 rounded border flex items-center gap-3 text-sm sm:text-base ${
                          highlightReference
                            ? 'bg-[#E6EFE9] border-[#557764] text-[#20282A] font-semibold'
                            : 'bg-[#F8F5ED] border-[#D8D9D0] text-[#303B3D]'
                        }`}
                      >
                        <span className="font-reference text-xs font-bold w-6 h-6 rounded border border-[#D8D9D0] bg-white inline-flex items-center justify-center shrink-0">
                          {opt.label}
                        </span>
                        <span>{opt.text}</span>
                      </div>
                    );
                  })}
                </div>

                {/* Controls: View Explanation & Static Question Navigation */}
                <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-[#D8D9D0]">
                  <button
                    type="button"
                    aria-expanded={showExplanation}
                    onClick={() => setShowExplanation((prev) => !prev)}
                    className="btn-primary cursor-pointer"
                  >
                    {showExplanation ? (
                      <>
                        <EyeOff className="w-4 h-4" aria-hidden="true" />
                        <span>Hide Explanation</span>
                      </>
                    ) : (
                      <>
                        <Eye className="w-4 h-4" aria-hidden="true" />
                        <span>View Explanation</span>
                      </>
                    )}
                  </button>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        handleSelectQuestion(
                          (questionIndex - 1 + PRACTICE_QUESTIONS.length) % PRACTICE_QUESTIONS.length
                        )
                      }
                      aria-label="Previous sample question"
                      className="min-w-[44px] min-h-[44px] rounded border border-[#D8D9D0] bg-white hover:bg-[#F2EDE2] inline-flex items-center justify-center cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                    </button>
                    {PRACTICE_QUESTIONS.map((q, idx) => (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => handleSelectQuestion(idx)}
                        aria-label={`Select sample question ${idx + 1}`}
                        className={`min-w-[44px] min-h-[44px] rounded font-reference text-xs border cursor-pointer ${
                          idx === questionIndex
                            ? 'bg-[#103E46] text-white border-[#103E46]'
                            : 'bg-white text-[#303B3D] border-[#D8D9D0]'
                        }`}
                      >
                        0{idx + 1}
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() =>
                        handleSelectQuestion((questionIndex + 1) % PRACTICE_QUESTIONS.length)
                      }
                      aria-label="Next sample question"
                      className="min-w-[44px] min-h-[44px] rounded border border-[#D8D9D0] bg-white hover:bg-[#F2EDE2] inline-flex items-center justify-center cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {showExplanation && (
                  <div className="bg-[#F2EDE2] border-l-2 border-[#557764] p-4 rounded text-sm sm:text-base text-[#20282A]">
                    <span className="block font-reference text-[11px] uppercase tracking-wider text-[#3A5847] mb-1">
                      Static Educational Explanation
                    </span>
                    {currentQuestion.explanation}
                  </div>
                )}
              </div>
            </div>

            <DemoNotice>{PRACTICE_DISCLAIMER}</DemoNotice>
          </div>
        </div>
      </div>
    </section>
  );
}

export default PrelimsPractice;
