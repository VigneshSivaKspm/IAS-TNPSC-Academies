import React from 'react';
import { MapPin, Phone, Mail, Clock, Globe } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { REGIONAL_LOCATIONS, REGIONAL_COVERAGE_NOTICE } from '../data/locations';
import { SectionHeading } from '../components/SectionHeading';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { DemoNotice } from '../components/DemoNotice';

export function Contact() {
  return (
    <section
      id="contact"
      className="leo-section bg-[#F8F5ED]"
      aria-label="Contact and Academy Information"
    >
      <div className="leo-container space-y-12">
        <div data-aos="fade-up">
          <SectionHeading
            label="29 / CONNECT WITH LEO"
            heading="Let's Talk About Your Public Service Ambition."
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Publication-Style Academy Contact Details */}
          <div className="lg:col-span-6 space-y-6" data-aos="fade-right">
            <div className="bg-white border border-[#D8D9D0] rounded-md p-6 sm:p-8 space-y-6">
              <div className="border-b border-[#D8D9D0] pb-4">
                <p className="font-reference text-xs uppercase tracking-widest text-[#8D592C] mb-1">
                  Sample Academy Location
                </p>
                <h3 className="font-editorial text-xl font-bold text-[#103E46]">
                  {BRAND_CONFIG.name}
                </h3>
                <p className="text-sm text-[#303B3D] mt-1 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#8A4032] shrink-0" aria-hidden="true" />
                  <span>{BRAND_CONFIG.contact.location}</span>
                </p>
                <p className="text-xs text-[#5D6B6E] mt-1">{BRAND_CONFIG.contact.addressNote}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm">
                <div className="space-y-1">
                  <p className="font-reference text-[10.5px] uppercase tracking-wider text-[#8D592C]">
                    Telephone (Placeholder)
                  </p>
                  <p className="font-medium text-[#20282A] flex items-center gap-2">
                    <Phone className="w-4 h-4 text-[#103E46]" aria-hidden="true" />
                    <span>{BRAND_CONFIG.contact.phone}</span>
                  </p>
                </div>

                <div className="space-y-1">
                  <p className="font-reference text-[10.5px] uppercase tracking-wider text-[#8D592C]">
                    General Enquiry Email
                  </p>
                  <p className="font-medium text-[#20282A] flex items-center gap-2 break-all">
                    <Mail className="w-4 h-4 text-[#103E46] shrink-0" aria-hidden="true" />
                    <span>{BRAND_CONFIG.contact.emails.general}</span>
                  </p>
                </div>

                <div className="space-y-1">
                  <p className="font-reference text-[10.5px] uppercase tracking-wider text-[#8D592C]">
                    UPSC Programme Info
                  </p>
                  <p className="font-medium text-[#20282A] break-all">
                    {BRAND_CONFIG.contact.emails.upsc}
                  </p>
                </div>

                <div className="space-y-1">
                  <p className="font-reference text-[10.5px] uppercase tracking-wider text-[#8D592C]">
                    TNPSC Programme Info
                  </p>
                  <p className="font-medium text-[#20282A] break-all">
                    {BRAND_CONFIG.contact.emails.tnpsc}
                  </p>
                </div>
              </div>

              <div className="border-t border-[#D8D9D0] pt-4 space-y-2">
                <p className="font-reference text-[10.5px] uppercase tracking-wider text-[#8D592C] flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#103E46]" aria-hidden="true" />
                  <span>Sample Academy Office Hours</span>
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#303B3D]">
                  {BRAND_CONFIG.contact.officeHours.map((oh) => (
                    <div key={oh.days} className="bg-[#F8F5ED] p-3 rounded border border-[#D8D9D0]">
                      <span className="block font-semibold text-[#103E46]">{oh.days}</span>
                      <span>{oh.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Illustrative Regional Coverage */}
            <div className="bg-[#F2EDE2] border border-[#D8D9D0] rounded-md p-6 space-y-4">
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-[#103E46]" aria-hidden="true" />
                <h3 className="font-editorial text-lg font-bold text-[#20282A]">
                  Illustrative Regional Reach Across Tamil Nadu
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {REGIONAL_LOCATIONS.map((city) => (
                  <span
                    key={city}
                    className="text-xs font-medium px-3 py-1.5 rounded bg-white border border-[#D8D9D0] text-[#103E46]"
                  >
                    {city}
                  </span>
                ))}
              </div>
              <DemoNotice>{REGIONAL_COVERAGE_NOTICE}</DemoNotice>
            </div>
          </div>

          {/* Right Academy Reception & Study Room Photography */}
          <div className="lg:col-span-6 space-y-6" data-aos="fade-left">
            <ImageWithFallback
              src="/assets/images/facilities/classroom.jpg"
              alt="Illustrative academy classroom and reception space"
              aspectRatio="16 / 10"
              containerClassName="rounded-md border border-[#D8D9D0]"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <ImageWithFallback
                src="/assets/images/facilities/study-hall.jpg"
                alt="Quiet study room seating area"
                aspectRatio="4 / 3"
                containerClassName="rounded border border-[#D8D9D0]"
              />
              <ImageWithFallback
                src="/assets/images/facilities/newspaper.jpg"
                alt="Study desk with reading materials and notes"
                aspectRatio="4 / 3"
                containerClassName="rounded border border-[#D8D9D0]"
              />
            </div>
            <DemoNotice>
              All contact details, telephone numbers, email addresses and regional references are demonstration
              placeholders only. No real office branches, navigation routes or live enquiry endpoints exist.
            </DemoNotice>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
