import React, { useState } from 'react';
import { BookOpen, MapPin, Phone, Mail, Clock, ShieldCheck } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { BrandLogo } from './BrandLogo';
import { DeveloperCredit } from './DeveloperCredit';
import { InformationDialog } from './InformationDialog';

const LEGAL_DIALOG_CONTENT = {
  privacy: {
    eyebrow: 'Legal & Privacy Notice — Demo',
    title: 'Privacy Policy — Demo',
    paragraphs: [
      'LEO IAS & TNPSC Academy is a frontend-only portfolio and demonstration website. It does not collect, process, store, transmit or sell personal, academic, financial or identification information.',
      'Visual placeholder fields in the course enquiry preview (such as name, mobile number, email address and additional notes) remain disabled and non-editable. Temporary educational preference selections are held strictly in component memory during your visit and are never saved to localStorage, sessionStorage or external servers.',
      'This demonstration uses no analytics trackers, advertising pixels or third-party data-collection scripts.',
    ],
  },
  terms: {
    eyebrow: 'Demonstration Terms — Demo',
    title: 'Terms & Conditions — Demo',
    paragraphs: [
      'All content, coaching programmes, pricing tiers, batch timings, faculty profiles, aspirant stories, study material previews, current-affairs articles and testimonials on this site are fictional examples created solely to illustrate civil services coaching website design.',
      'No commercial offer, course availability, scholarship entitlement, coaching contract or guaranteed examination outcome is created by viewing or interacting with this demonstration.',
      'Before enrolling in any real examination coaching programme, prospective aspirants must verify exact syllabuses, fees, schedules and terms directly with a real coaching provider.',
    ],
  },
  examInfo: {
    eyebrow: 'Official Verification Notice',
    title: 'Examination Information Disclaimer',
    paragraphs: [
      'LEO IAS & TNPSC Academy is not affiliated with, approved by, endorsed by or operated by the Union Public Service Commission (UPSC), the Tamil Nadu Public Service Commission (TNPSC), or any central or state government department.',
      'References to UPSC, TNPSC, IAS, IPS, IFS and examination categories are purely descriptive for educational demonstration.',
      'Official examination rules, eligibility, age limits, attempt restrictions, fee structures, syllabuses and dates change periodically and must always be verified directly through official government notifications.',
    ],
  },
};

export function Footer() {
  const [activeLegalKey, setActiveLegalKey] = useState(null);
  const currentYear = new Date().getFullYear();

  const activeDialog = activeLegalKey ? LEGAL_DIALOG_CONTENT[activeLegalKey] : null;

  return (
    <footer className="dark-surface bg-[#082B32] text-[#F8F5ED] border-t border-[#C28B55]/40">
      {/* Top Editorial Spread Statement */}
      <div className="leo-container pt-14 pb-12 border-b border-[#D8D9D0]/15">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <p className="font-reference text-xs uppercase tracking-[0.2em] text-[#C28B55] mb-3">
              The Civil Services Chronicle
            </p>
            <h2 className="font-editorial text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#F8F5ED] leading-[1.08]">
              Knowledge. Character. Service.
            </h2>
            <p className="mt-4 text-lg text-[#E2EFF0] font-editorial italic">
              “{BRAND_CONFIG.tagline}”
            </p>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            <div className="inline-flex items-center gap-3 px-4 py-3 rounded border border-[#C28B55]/35 bg-[#103E46]/60">
              <BookOpen className="w-6 h-6 text-[#C28B55]" strokeWidth={1.5} aria-hidden="true" />
              <div className="text-xs">
                <span className="block font-reference uppercase tracking-wider text-[#F1E3D2]">
                  Handbook Edition
                </span>
                <span className="text-[#E2EFF0]/80">Frontend Demonstration Website</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="leo-container py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
        {/* Brand Column */}
        <div className="lg:col-span-4 space-y-5">
          <BrandLogo variant="dark" size="desktop" />
          <p className="text-sm text-[#E2EFF0]/85 leading-relaxed max-w-sm">
            A contemporary civil services coaching website demonstration celebrating structured preparation, conceptual understanding, analytical thinking, ethical awareness and purposeful mentorship.
          </p>
          <div className="space-y-2 text-xs text-[#E2EFF0]/80">
            <p className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#C28B55] shrink-0 mt-0.5" strokeWidth={1.6} aria-hidden="true" />
              <span>{BRAND_CONFIG.contact.location}</span>
            </p>
            <p className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#C28B55] shrink-0" strokeWidth={1.6} aria-hidden="true" />
              <span>{BRAND_CONFIG.contact.phone}</span>
            </p>
            <p className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#C28B55] shrink-0" strokeWidth={1.6} aria-hidden="true" />
              <span>{BRAND_CONFIG.contact.emails.general}</span>
            </p>
            <p className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#C28B55] shrink-0" strokeWidth={1.6} aria-hidden="true" />
              <span>Monday – Saturday: 8 AM – 8 PM</span>
            </p>
          </div>
        </div>

        {/* Quick Navigation */}
        <div className="lg:col-span-2 space-y-3">
          <h3 className="font-reference text-xs uppercase tracking-widest text-[#C28B55]">
            Quick Navigation
          </h3>
          <ul className="space-y-2 text-sm text-[#E2EFF0]/85">
            <li><a href="#home" className="hover:text-[#C28B55] transition-colors">Home</a></li>
            <li><a href="#about-academy" className="hover:text-[#C28B55] transition-colors">About Our Academy</a></li>
            <li><a href="#upsc-pathway" className="hover:text-[#C28B55] transition-colors">UPSC Programmes</a></li>
            <li><a href="#tnpsc-pathway" className="hover:text-[#C28B55] transition-colors">TNPSC Programmes</a></li>
            <li><a href="#preparation-framework" className="hover:text-[#C28B55] transition-colors">Learning Framework</a></li>
            <li><a href="#faculty" className="hover:text-[#C28B55] transition-colors">Faculty</a></li>
            <li><a href="#study-resources" className="hover:text-[#C28B55] transition-colors">Study Resources</a></li>
            <li><a href="#contact" className="hover:text-[#C28B55] transition-colors">Contact</a></li>
          </ul>
        </div>

        {/* UPSC Preparation */}
        <div className="lg:col-span-2 space-y-3">
          <h3 className="font-reference text-xs uppercase tracking-widest text-[#C28B55]">
            UPSC Preparation
          </h3>
          <ul className="space-y-2 text-sm text-[#E2EFF0]/85">
            <li><a href="#programmes" className="hover:text-[#C28B55] transition-colors">Comprehensive Foundation</a></li>
            <li><a href="#prelims-practice" className="hover:text-[#C28B55] transition-colors">Preliminary Examination Preparation</a></li>
            <li><a href="#answer-writing" className="hover:text-[#C28B55] transition-colors">Main Examination Preparation</a></li>
            <li><a href="#optional-essay" className="hover:text-[#C28B55] transition-colors">Essay and Ethics</a></li>
            <li><a href="#optional-essay" className="hover:text-[#C28B55] transition-colors">Optional Subject Awareness</a></li>
            <li><a href="#interview-awareness" className="hover:text-[#C28B55] transition-colors">Personality Test Awareness</a></li>
          </ul>
        </div>

        {/* TNPSC & Resources */}
        <div className="lg:col-span-2 space-y-3">
          <h3 className="font-reference text-xs uppercase tracking-widest text-[#C28B55]">
            TNPSC &amp; Learning
          </h3>
          <ul className="space-y-2 text-sm text-[#E2EFF0]/85">
            <li><a href="#tnpsc-pathway" className="hover:text-[#C28B55] transition-colors">Group I</a></li>
            <li><a href="#tnpsc-pathway" className="hover:text-[#C28B55] transition-colors">Group II &amp; IIA</a></li>
            <li><a href="#tnpsc-pathway" className="hover:text-[#C28B55] transition-colors">Group IV</a></li>
            <li><a href="#bilingual-learning" className="hover:text-[#C28B55] transition-colors">General Tamil</a></li>
            <li><a href="#tamil-nadu-knowledge" className="hover:text-[#C28B55] transition-colors">Tamil Nadu Administration</a></li>
            <li><a href="#current-affairs" className="hover:text-[#C28B55] transition-colors">Current Affairs Chronicle</a></li>
            <li><a href="#general-studies" className="hover:text-[#C28B55] transition-colors">General Studies Explorer</a></li>
            <li><a href="#preparation-planner" className="hover:text-[#C28B55] transition-colors">Preparation Planner</a></li>
            <li><a href="#batch-schedules" className="hover:text-[#C28B55] transition-colors">Batch Information</a></li>
          </ul>
        </div>

        {/* Social Media Placeholders */}
        <div className="lg:col-span-2 space-y-3">
          <h3 className="font-reference text-xs uppercase tracking-widest text-[#C28B55]">
            Social Placeholders
          </h3>
          <p className="text-[11px] text-[#E2EFF0]/65 leading-relaxed">
            Illustrative social destinations only — no external live channels are linked.
          </p>
          <ul className="space-y-2 text-sm text-[#E2EFF0]/85">
            {BRAND_CONFIG.socialPlaceholders.map((soc) => (
              <li key={soc.name} className="flex items-center justify-between border-b border-[#D8D9D0]/10 pb-1">
                <span>{soc.name}</span>
                <span className="font-reference text-[10px] uppercase text-[#C28B55]">Demo</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Institutional Disclaimers */}
      <div className="leo-container pb-10 space-y-4">
        <div className="rounded border border-[#C28B55]/30 bg-[#103E46]/45 p-5 text-xs text-[#E2EFF0]/85 leading-relaxed space-y-2">
          <p className="flex items-center gap-2 font-reference uppercase tracking-wider text-[#F1E3D2]">
            <ShieldCheck className="w-4 h-4 text-[#C28B55]" strokeWidth={1.75} aria-hidden="true" />
            <span>Mandatory Institutional &amp; Demonstration Disclaimer</span>
          </p>
          <p>{BRAND_CONFIG.demonstrationStatus.institutionalDisclaimer}</p>
          <p className="text-[#F1E3D2]/90">{BRAND_CONFIG.demonstrationStatus.examinationReferenceDisclaimer}</p>
        </div>

        {/* Footer Legal Row */}
        <div className="pt-4 border-t border-[#D8D9D0]/15 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-[#E2EFF0]/80">
          <p>© {currentYear} {BRAND_CONFIG.name}. All Rights Reserved.</p>
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <button
              type="button"
              onClick={() => setActiveLegalKey('privacy')}
              className="hover:text-[#C28B55] underline underline-offset-4 cursor-pointer"
            >
              Privacy Policy — Demo
            </button>
            <button
              type="button"
              onClick={() => setActiveLegalKey('terms')}
              className="hover:text-[#C28B55] underline underline-offset-4 cursor-pointer"
            >
              Terms &amp; Conditions — Demo
            </button>
            <button
              type="button"
              onClick={() => setActiveLegalKey('examInfo')}
              className="hover:text-[#C28B55] underline underline-offset-4 cursor-pointer"
            >
              Examination Information Disclaimer
            </button>
            <span className="font-reference uppercase tracking-wider text-[#C28B55]">
              Demonstration Website
            </span>
          </div>
        </div>
      </div>

      {/* Mandatory Legendary One Attribution at Absolute Bottom */}
      <DeveloperCredit />

      {/* Accessible Static Legal Dialogs */}
      <InformationDialog
        isOpen={Boolean(activeDialog)}
        onClose={() => setActiveLegalKey(null)}
        eyebrow={activeDialog?.eyebrow}
        title={activeDialog?.title || ''}
      >
        {activeDialog && (
          <div className="space-y-4 text-sm sm:text-base text-[#303B3D] leading-relaxed">
            {activeDialog.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
        )}
      </InformationDialog>
    </footer>
  );
}

export default Footer;
