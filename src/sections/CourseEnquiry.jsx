import React, { useState } from 'react';
import { RotateCcw, Eye, ShieldCheck, Info } from 'lucide-react';
import { ENQUIRY_OPTIONS } from '../data/enrolment';
import { PROGRAMMES, EXAM_TO_PROGRAMMES_MAP } from '../data/programmes';
import { SectionHeading } from '../components/SectionHeading';
import { ImageWithFallback } from '../components/ImageWithFallback';

export function CourseEnquiry({ preferences, onUpdatePreferences, onResetPreferences }) {
  const [previewShown, setPreviewShown] = useState(false);

  const matchingProgrammeIds =
    EXAM_TO_PROGRAMMES_MAP[preferences.examination] || [];
  const matchingProgrammes = PROGRAMMES.filter((p) =>
    matchingProgrammeIds.includes(p.id)
  );

  const handleFieldChange = (field, value) => {
    setPreviewShown(false);
    if (field === 'examination') {
      const nextIds = EXAM_TO_PROGRAMMES_MAP[value] || [];
      const stillValid = nextIds.includes(preferences.programmeId);
      onUpdatePreferences({
        ...preferences,
        examination: value,
        programmeId: stillValid ? preferences.programmeId : nextIds[0] || '',
      });
      return;
    }
    onUpdatePreferences({ ...preferences, [field]: value });
  };

  const handlePreviewSubmit = (e) => {
    e.preventDefault();
    setPreviewShown(true);
  };

  const handleReset = () => {
    setPreviewShown(false);
    onResetPreferences();
  };

  return (
    <section
      id="enquiry-preview"
      className="leo-section bg-[#E2EFF0]/45 border-b border-[#D8D9D0]"
      aria-label="Interactive Course Enquiry Preview"
    >
      <div className="leo-container space-y-10">
        <div data-aos="fade-up">
          <SectionHeading
            label="27 / EXPLORE YOUR NEXT STEP"
            heading="Your Ambition Deserves a Clear Beginning."
            description="Preview how a civil services coaching academy enquiry interface may help aspirants explore examination categories, learning formats and preparation preferences."
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Editorial Composition */}
          <div className="lg:col-span-5 space-y-6" data-aos="fade-right">
            <ImageWithFallback
              src="/assets/images/enquiries/enquiry-study.jpg"
              alt="Organised study desk, notebook and reference books representing preparation planning"
              aspectRatio="4 / 5"
              containerClassName="rounded-md border border-[#D8D9D0]"
            />

            <div className="bg-[#103E46] text-[#F8F5ED] p-6 rounded-md space-y-4">
              <p className="font-reference text-xs uppercase tracking-widest text-[#C28B55]">
                Conceptual Exploration Steps
              </p>
              <ul className="space-y-3 text-sm">
                <li className="border-b border-[#F8F5ED]/15 pb-2.5">
                  <span className="font-reference text-[#C28B55] mr-2">01 —</span>
                  Choose Your Examination
                </li>
                <li className="border-b border-[#F8F5ED]/15 pb-2.5">
                  <span className="font-reference text-[#C28B55] mr-2">02 —</span>
                  Explore Preparation Programmes
                </li>
                <li>
                  <span className="font-reference text-[#C28B55] mr-2">03 —</span>
                  Understand Your Learning Options
                </li>
              </ul>
            </div>
          </div>

          {/* Right Clean White Demonstration Enquiry Interface */}
          <div
            className="lg:col-span-7 bg-white border border-[#D8D9D0] rounded-md p-6 sm:p-8 shadow-xs space-y-6"
            data-aos="fade-left"
          >
            <div className="border-b border-[#D8D9D0] pb-4 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-editorial text-xl sm:text-2xl font-bold text-[#103E46]">
                  Civil Services Coaching Enquiry — Demo
                </h3>
                <span className="demo-badge">No Data Collected</span>
              </div>
              <p className="flex items-start gap-2 text-xs sm:text-sm text-[#8A4032] bg-[#F3E7E1] border border-[#8A4032]/30 p-3 rounded">
                <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  Demo interface only. Please do not provide personal, academic, financial or confidential information.
                </span>
              </p>
            </div>

            <form onSubmit={handlePreviewSubmit} className="space-y-5" noValidate>
              {/* Disabled / Non-Editable Visual Placeholders for Personal Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-[#F8F5ED] p-4 rounded border border-[#D8D9D0]">
                <div>
                  <label
                    htmlFor="demo-name"
                    className="block text-xs font-semibold text-[#5D6B6E] mb-1"
                  >
                    Aspirant Full Name (Disabled Demo)
                  </label>
                  <input
                    id="demo-name"
                    type="text"
                    disabled
                    readOnly
                    value="Demonstration Placeholder"
                    aria-describedby="personal-disabled-note"
                    className="w-full px-3 py-2 text-sm rounded border border-[#D8D9D0] bg-[#F2EDE2] text-[#5D6B6E] cursor-not-allowed"
                  />
                </div>
                <div>
                  <label
                    htmlFor="demo-mobile"
                    className="block text-xs font-semibold text-[#5D6B6E] mb-1"
                  >
                    Mobile Number (Disabled Demo)
                  </label>
                  <input
                    id="demo-mobile"
                    type="tel"
                    disabled
                    readOnly
                    value="+91 XXXXX XXXXX"
                    className="w-full px-3 py-2 text-sm rounded border border-[#D8D9D0] bg-[#F2EDE2] text-[#5D6B6E] cursor-not-allowed"
                  />
                </div>
                <div>
                  <label
                    htmlFor="demo-email"
                    className="block text-xs font-semibold text-[#5D6B6E] mb-1"
                  >
                    Email Address (Disabled Demo)
                  </label>
                  <input
                    id="demo-email"
                    type="email"
                    disabled
                    readOnly
                    value="demo@leoiasacademy.example"
                    className="w-full px-3 py-2 text-sm rounded border border-[#D8D9D0] bg-[#F2EDE2] text-[#5D6B6E] cursor-not-allowed"
                  />
                </div>
                <p id="personal-disabled-note" className="sm:col-span-3 text-[11px] text-[#5D6B6E] m-0">
                  Identity and contact inputs are intentionally locked in this frontend demonstration.
                </p>
              </div>

              {/* Predefined Non-Personal Educational Preference Dropdowns */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="pref-exam"
                    className="block text-xs font-semibold text-[#20282A] mb-1.5"
                  >
                    Preferred Examination
                  </label>
                  <select
                    id="pref-exam"
                    value={preferences.examination}
                    onChange={(e) => handleFieldChange('examination', e.target.value)}
                    className="w-full min-h-[44px] px-3 py-2 text-sm rounded border border-[#D8D9D0] bg-white text-[#20282A]"
                  >
                    {ENQUIRY_OPTIONS.examinations.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="pref-programme"
                    className="block text-xs font-semibold text-[#20282A] mb-1.5"
                  >
                    Preferred Coaching Programme
                  </label>
                  {matchingProgrammes.length > 0 ? (
                    <select
                      id="pref-programme"
                      value={preferences.programmeId}
                      onChange={(e) => handleFieldChange('programmeId', e.target.value)}
                      className="w-full min-h-[44px] px-3 py-2 text-sm rounded border border-[#D8D9D0] bg-white text-[#20282A]"
                    >
                      {matchingProgrammes.map((prog) => (
                        <option key={prog.id} value={prog.id}>
                          {prog.number} — {prog.title}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <div className="p-2.5 text-xs bg-[#F3E7E1] border border-[#8A4032]/30 rounded flex items-center justify-between gap-2">
                      <span>No matching demo programme for this selection.</span>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="underline font-semibold text-[#8A4032] cursor-pointer"
                      >
                        Reset
                      </button>
                    </div>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="pref-qual"
                    className="block text-xs font-semibold text-[#20282A] mb-1.5"
                  >
                    Educational Qualification Category
                  </label>
                  <select
                    id="pref-qual"
                    value={preferences.qualification}
                    onChange={(e) => handleFieldChange('qualification', e.target.value)}
                    className="w-full min-h-[44px] px-3 py-2 text-sm rounded border border-[#D8D9D0] bg-white text-[#20282A]"
                  >
                    {ENQUIRY_OPTIONS.qualifications.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="pref-stage"
                    className="block text-xs font-semibold text-[#20282A] mb-1.5"
                  >
                    Preparation Stage
                  </label>
                  <select
                    id="pref-stage"
                    value={preferences.stage}
                    onChange={(e) => handleFieldChange('stage', e.target.value)}
                    className="w-full min-h-[44px] px-3 py-2 text-sm rounded border border-[#D8D9D0] bg-white text-[#20282A]"
                  >
                    {ENQUIRY_OPTIONS.preparationStages.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="pref-language"
                    className="block text-xs font-semibold text-[#20282A] mb-1.5"
                  >
                    Preferred Learning Language
                  </label>
                  <select
                    id="pref-language"
                    value={preferences.language}
                    onChange={(e) => handleFieldChange('language', e.target.value)}
                    className="w-full min-h-[44px] px-3 py-2 text-sm rounded border border-[#D8D9D0] bg-white text-[#20282A]"
                  >
                    {ENQUIRY_OPTIONS.languages.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="pref-format"
                    className="block text-xs font-semibold text-[#20282A] mb-1.5"
                  >
                    Preferred Learning Format
                  </label>
                  <select
                    id="pref-format"
                    value={preferences.format}
                    onChange={(e) => handleFieldChange('format', e.target.value)}
                    className="w-full min-h-[44px] px-3 py-2 text-sm rounded border border-[#D8D9D0] bg-white text-[#20282A]"
                  >
                    {ENQUIRY_OPTIONS.formats.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="pref-batch"
                    className="block text-xs font-semibold text-[#20282A] mb-1.5"
                  >
                    Preferred Batch
                  </label>
                  <select
                    id="pref-batch"
                    value={preferences.batch}
                    onChange={(e) => handleFieldChange('batch', e.target.value)}
                    className="w-full min-h-[44px] px-3 py-2 text-sm rounded border border-[#D8D9D0] bg-white text-[#20282A]"
                  >
                    {ENQUIRY_OPTIONS.batches.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="pref-duration"
                    className="block text-xs font-semibold text-[#20282A] mb-1.5"
                  >
                    Programme Duration Preference
                  </label>
                  <select
                    id="pref-duration"
                    value={preferences.duration}
                    onChange={(e) => handleFieldChange('duration', e.target.value)}
                    className="w-full min-h-[44px] px-3 py-2 text-sm rounded border border-[#D8D9D0] bg-white text-[#20282A]"
                  >
                    {ENQUIRY_OPTIONS.durations.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="pref-start"
                  className="block text-xs font-semibold text-[#20282A] mb-1.5"
                >
                  Expected Preparation Start
                </label>
                <select
                  id="pref-start"
                  value={preferences.start}
                  onChange={(e) => handleFieldChange('start', e.target.value)}
                  className="w-full min-h-[44px] px-3 py-2 text-sm rounded border border-[#D8D9D0] bg-white text-[#20282A]"
                >
                  {ENQUIRY_OPTIONS.starts.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="demo-additional"
                  className="block text-xs font-semibold text-[#5D6B6E] mb-1.5"
                >
                  Additional Information (Non-Editable Demo Placeholder)
                </label>
                <textarea
                  id="demo-additional"
                  rows={2}
                  disabled
                  readOnly
                  value="Disabled in demonstration mode to prevent personal or academic data entry."
                  className="w-full px-3 py-2 text-sm rounded border border-[#D8D9D0] bg-[#F2EDE2] text-[#5D6B6E] cursor-not-allowed"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button type="submit" className="btn-primary cursor-pointer">
                  <Eye className="w-4 h-4" aria-hidden="true" />
                  <span>Preview My Preparation Enquiry</span>
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="btn-secondary cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  <span>Reset Preferences</span>
                </button>
              </div>
            </form>

            {previewShown && (
              <div
                role="status"
                aria-live="polite"
                className="bg-[#F2EDE2] border-l-4 border-[#103E46] p-5 rounded space-y-3"
              >
                <div className="flex items-start gap-2.5 text-sm font-medium text-[#103E46]">
                  <Info className="w-5 h-5 shrink-0 mt-0.5 text-[#8D592C]" aria-hidden="true" />
                  <p>
                    This is a civil services coaching website demonstration. No personal information has been
                    collected, no course enquiry has been submitted, no examination eligibility assessment has been
                    performed and no enrolment has been created.
                  </p>
                </div>
                <div className="text-xs text-[#303B3D] grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-2 border-t border-[#D8D9D0]">
                  <span><strong>Examination:</strong> {preferences.examination}</span>
                  <span>
                    <strong>Programme:</strong>{' '}
                    {PROGRAMMES.find((p) => p.id === preferences.programmeId)?.title || 'None selected'}
                  </span>
                  <span><strong>Format:</strong> {preferences.format}</span>
                  <span><strong>Language:</strong> {preferences.language}</span>
                  <span><strong>Batch:</strong> {preferences.batch}</span>
                  <span><strong>Duration:</strong> {preferences.duration}</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default CourseEnquiry;
