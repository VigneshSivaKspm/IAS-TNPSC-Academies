import React, { useState } from 'react';
import { Users, Laptop, MonitorPlay, CalendarDays, ArrowUpRight } from 'lucide-react';
import {
  LEARNING_FORMATS,
  BATCH_FILTERS,
  SAMPLE_BATCHES,
  BATCH_DISCLAIMER,
} from '../data/batches';
import { SectionHeading } from '../components/SectionHeading';
import { DemoNotice } from '../components/DemoNotice';

const FORMAT_ICONS = {
  Users,
  Laptop,
  MonitorPlay,
  CalendarDays,
};

export function BatchSchedules({ onSelectBatchPreference }) {
  const [activeFilter, setActiveFilter] = useState('All Batches');

  const filteredBatches =
    activeFilter === 'All Batches'
      ? SAMPLE_BATCHES
      : SAMPLE_BATCHES.filter((b) => b.tags.includes(activeFilter));

  return (
    <section
      id="batch-schedules"
      className="leo-section bg-[#E2EFF0]/40 border-b border-[#D8D9D0]"
      aria-label="Batch Schedules and Learning Formats"
    >
      <div className="leo-container space-y-12">
        <div data-aos="fade-up">
          <SectionHeading
            label="17 / FLEXIBLE LEARNING CONCEPTS"
            heading="Preparation That Fits Different Routines."
          />
        </div>

        {/* Four Illustrative Learning Formats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {LEARNING_FORMATS.map((fmt, idx) => {
            const Icon = FORMAT_ICONS[fmt.icon] || Users;
            return (
              <div
                key={fmt.id}
                data-aos="fade-up"
                data-aos-delay={idx * 70}
                className="bg-white border border-[#D8D9D0] p-6 rounded-md space-y-3"
              >
                <Icon className="w-6 h-6 text-[#103E46]" strokeWidth={1.6} aria-hidden="true" />
                <h3 className="font-editorial text-lg font-bold text-[#20282A]">{fmt.title}</h3>
                <p className="text-sm text-[#303B3D] leading-relaxed">{fmt.description}</p>
              </div>
            );
          })}
        </div>

        {/* Filterable Sample Batch Schedule */}
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h3 className="secondary-heading font-bold text-[#103E46]">
              Illustrative Batch Schedule
            </h3>
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter sample batches">
              {BATCH_FILTERS.map((filter) => {
                const isSelected = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveFilter(filter)}
                    className={`min-h-[42px] px-3.5 py-1.5 rounded text-xs sm:text-sm font-medium border cursor-pointer transition-colors ${
                      isSelected
                        ? 'bg-[#103E46] text-white border-[#103E46]'
                        : 'bg-white text-[#303B3D] border-[#D8D9D0] hover:border-[#103E46]'
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="bg-white border border-[#D8D9D0] rounded-md overflow-hidden">
            {/* Desktop Table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#F2EDE2] border-b border-[#D8D9D0]">
                    <th className="py-3.5 px-6 font-reference text-xs uppercase tracking-wider text-[#8D592C]">
                      Batch Name
                    </th>
                    <th className="py-3.5 px-6 font-reference text-xs uppercase tracking-wider text-[#8D592C]">
                      Sample Days
                    </th>
                    <th className="py-3.5 px-6 font-reference text-xs uppercase tracking-wider text-[#8D592C]">
                      Sample Time
                    </th>
                    <th className="py-3.5 px-6 font-reference text-xs uppercase tracking-wider text-[#8D592C]">
                      Format
                    </th>
                    <th className="py-3.5 px-6 font-reference text-xs uppercase tracking-wider text-[#8D592C] text-right">
                      Enquiry Action
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D8D9D0]">
                  {filteredBatches.map((batch) => (
                    <tr key={batch.id} className="hover:bg-[#F8F5ED]/60 transition-colors">
                      <td className="py-4 px-6 font-semibold text-[#20282A]">{batch.name}</td>
                      <td className="py-4 px-6 text-sm text-[#303B3D]">{batch.days}</td>
                      <td className="py-4 px-6 font-reference text-xs text-[#103E46]">{batch.time}</td>
                      <td className="py-4 px-6">
                        <span className="font-reference text-[11px] uppercase px-2.5 py-1 rounded bg-[#E2EFF0] text-[#103E46]">
                          {batch.format}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-right">
                        <a
                          href="#enquiry-preview"
                          onClick={() => onSelectBatchPreference && onSelectBatchPreference(batch)}
                          className="editorial-link text-xs text-[#103E46]"
                        >
                          <span>Explore This Batch</span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Stacked Cards */}
            <div className="md:hidden divide-y divide-[#D8D9D0]">
              {filteredBatches.map((batch) => (
                <div key={batch.id} className="p-5 space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-editorial text-base font-bold text-[#20282A]">{batch.name}</h4>
                    <span className="font-reference text-[10px] uppercase px-2 py-0.5 rounded bg-[#E2EFF0] text-[#103E46]">
                      {batch.format}
                    </span>
                  </div>
                  <p className="text-xs text-[#303B3D]">
                    {batch.days} • <span className="font-reference text-[#103E46]">{batch.time}</span>
                  </p>
                  <a
                    href="#enquiry-preview"
                    onClick={() => onSelectBatchPreference && onSelectBatchPreference(batch)}
                    className="editorial-link text-xs text-[#103E46] inline-flex pt-1"
                  >
                    <span>Explore This Batch</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              ))}
            </div>
          </div>

          <DemoNotice>{BATCH_DISCLAIMER}</DemoNotice>
        </div>
      </div>
    </section>
  );
}

export default BatchSchedules;
