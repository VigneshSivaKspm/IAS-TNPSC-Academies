import React, { useState, useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';
import { THEME_TOKENS } from './config/theme';
import { useReducedMotion } from './hooks/useReducedMotion';

import { Hero } from './sections/Hero';
import { CivilServicesPathways } from './sections/CivilServicesPathways';
import { AcademyHighlights } from './sections/AcademyHighlights';
import { UPSCPathway } from './sections/UPSCPathway';
import { TNPSCPathway } from './sections/TNPSCPathway';
import { CoachingProgrammes } from './sections/CoachingProgrammes';
import { AboutAcademy } from './sections/AboutAcademy';
import { PreparationFramework } from './sections/PreparationFramework';
import { GeneralStudies } from './sections/GeneralStudies';
import { TamilNaduKnowledge } from './sections/TamilNaduKnowledge';
import { CurrentAffairsChronicle } from './sections/CurrentAffairsChronicle';
import { AnswerWritingStudio } from './sections/AnswerWritingStudio';
import { PrelimsPractice } from './sections/PrelimsPractice';
import { OptionalSubjectsAndEssay } from './sections/OptionalSubjectsAndEssay';
import { InterviewAwareness } from './sections/InterviewAwareness';
import { EthicsAndPublicService } from './sections/EthicsAndPublicService';
import { BilingualLearning } from './sections/BilingualLearning';
import { ReferenceLibrary } from './sections/ReferenceLibrary';
import { WeeklyPreparationPlanner } from './sections/WeeklyPreparationPlanner';
import { BatchSchedules } from './sections/BatchSchedules';
import { ProgrammePackages } from './sections/ProgrammePackages';
import { FacultyMentorship } from './sections/FacultyMentorship';
import { AcademyFacilities } from './sections/AcademyFacilities';
import { AspirantJourneys } from './sections/AspirantJourneys';
import { WhyChooseLEO } from './sections/WhyChooseLEO';
import { Scholarships } from './sections/Scholarships';
import { AcademyGalleryEvents } from './sections/AcademyGalleryEvents';
import { Testimonials } from './sections/Testimonials';
import { EnrolmentInformation } from './sections/EnrolmentInformation';
import { CourseEnquiry } from './sections/CourseEnquiry';
import { FAQ } from './sections/FAQ';
import { FinalCTA } from './sections/FinalCTA';
import { Contact } from './sections/Contact';

const DEFAULT_ENQUIRY_PREFERENCES = {
  examination: 'UPSC Civil Services',
  programmeId: 'upsc-comprehensive-foundation',
  qualification: 'Undergraduate Graduate',
  stage: 'Starting Preparation',
  language: 'English',
  format: 'Classroom',
  batch: 'Morning',
  duration: '12–18 Months',
  start: 'Exploring Immediate Preparation',
};

export function App() {
  const prefersReducedMotion = useReducedMotion();
  const [programmeFilter, setProgrammeFilter] = useState('All Programmes');
  const [enquiryPreferences, setEnquiryPreferences] = useState(DEFAULT_ENQUIRY_PREFERENCES);

  useEffect(() => {
    AOS.init({
      ...THEME_TOKENS.aosDefaults,
      disable: prefersReducedMotion,
    });
  }, [prefersReducedMotion]);

  const handleSelectProgrammeFromDialog = (programme) => {
    const matchedExam = programme.tags.includes('TNPSC')
      ? 'TNPSC Group I'
      : 'UPSC Civil Services';
    setEnquiryPreferences((prev) => ({
      ...prev,
      examination: matchedExam,
      programmeId: programme.id,
    }));
  };

  const handleSelectBatchPreference = (batch) => {
    setEnquiryPreferences((prev) => ({
      ...prev,
      batch: batch.preferenceValue || 'Not Yet Decided',
      format: batch.format || 'Not Yet Decided',
    }));
  };

  const handleSelectPackage = (pkg) => {
    setEnquiryPreferences((prev) => ({
      ...prev,
      examination: pkg.examPreference,
      duration: pkg.durationPreference,
    }));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F5ED] text-[#20282A] max-w-[1920px] mx-auto">
      <a href="#main-content" className="skip-to-content">
        Skip to Main Content
      </a>

      <Header onSelectProgrammeFilter={setProgrammeFilter} />

      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        <Hero />
        <CivilServicesPathways
          onSelectPathway={(examName) =>
            setEnquiryPreferences((prev) => ({ ...prev, examination: examName }))
          }
        />
        <AcademyHighlights />
        <UPSCPathway />
        <TNPSCPathway onExploreCategory={setProgrammeFilter} />
        <CoachingProgrammes
          activeFilter={programmeFilter}
          onFilterChange={setProgrammeFilter}
          onSelectEnquiryProgramme={handleSelectProgrammeFromDialog}
        />
        <AboutAcademy />
        <PreparationFramework />
        <GeneralStudies />
        <TamilNaduKnowledge />
        <CurrentAffairsChronicle />
        <AnswerWritingStudio />
        <PrelimsPractice />
        <OptionalSubjectsAndEssay />
        <InterviewAwareness />
        <EthicsAndPublicService />
        <BilingualLearning />
        <ReferenceLibrary />
        <WeeklyPreparationPlanner />
        <BatchSchedules onSelectBatchPreference={handleSelectBatchPreference} />
        <ProgrammePackages onSelectPackage={handleSelectPackage} />
        <FacultyMentorship />
        <AcademyFacilities />
        <AspirantJourneys />
        <WhyChooseLEO />
        <Scholarships />
        <AcademyGalleryEvents />
        <Testimonials />
        <EnrolmentInformation />
        <CourseEnquiry
          preferences={enquiryPreferences}
          onUpdatePreferences={setEnquiryPreferences}
          onResetPreferences={() => setEnquiryPreferences(DEFAULT_ENQUIRY_PREFERENCES)}
        />
        <FAQ />
        <FinalCTA />
        <Contact />
      </main>

      <Footer />
      <ScrollToTop />
    </div>
  );
}

export default App;
