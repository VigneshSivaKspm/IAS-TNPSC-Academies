import React, { useState } from 'react';
import { CalendarDays } from 'lucide-react';
import { PREPARATION_PLANS, PLANNER_DISCLAIMER } from '../data/preparationPlans';
import { SectionHeading } from '../components/SectionHeading';
import { DemoNotice } from '../components/DemoNotice';

export function WeeklyPreparationPlanner() {
  const [activeModeId, setActiveModeId] = useState(PREPARATION_PLANS[0].id);
  const activePlan =
    PREPARATION_PLANS.find((m) => m.id === activeModeId) || PREPARATION_PLANS[0];

  return (
    <section
      id="preparation-planner"
      className="leo-section bg-[#F8F5ED] border-b border-[#D8D9D0]"
      aria-label="The Aspirant's Week — Interactive Preparation Planner"
    >
      <div className="leo-container">
        <div data-aos="fade-up">
          <SectionHeading
            label="16 / PREPARATION WITH BALANCE"
            heading="Consistency Is Built Through Manageable Steps."
            description="Explore illustrative weekly preparation schedules that demonstrate how different learning activities may be organised."
          />
        </div>

        {/* Planning Mode Tabs */}
        <div
          className="mt-10 flex flex-wrap gap-3"
          role="tablist"
          aria-label="Select illustrative preparation planning mode"
        >
          {PREPARATION_PLANS.map((mode, idx) => {
            const isSelected = mode.id === activeModeId;
            return (
              <button
                key={mode.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveModeId(mode.id)}
                className={`min-h-[46px] px-5 py-2.5 rounded border text-sm font-semibold cursor-pointer transition-colors ${
                  isSelected
                    ? 'bg-[#103E46] text-[#F8F5ED] border-[#103E46]'
                    : 'bg-white text-[#20282A] border-[#D8D9D0] hover:border-[#103E46]'
                }`}
              >
                <span className="font-reference text-xs mr-2 opacity-80">0{idx + 1}</span>
                {mode.label}
              </button>
            );
          })}
        </div>

        {/* Active Static Timetable */}
        <div
          role="tabpanel"
          className="mt-6 bg-white border border-[#D8D9D0] rounded-md overflow-hidden"
        >
          <div className="bg-[#F2EDE2] px-6 py-4 border-b border-[#D8D9D0] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <CalendarDays className="w-5 h-5 text-[#103E46]" aria-hidden="true" />
              <h3 className="font-editorial text-lg font-bold text-[#20282A]">
                The Aspirant&apos;s Week — {activePlan.label}
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-[#303B3D]">{activePlan.summary}</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#D8D9D0] bg-[#F8F5ED]">
                  <th className="py-3.5 px-6 font-reference text-xs uppercase tracking-wider text-[#8D592C]">
                    Day
                  </th>
                  <th className="py-3.5 px-6 font-reference text-xs uppercase tracking-wider text-[#8D592C]">
                    Primary Learning Focus
                  </th>
                  <th className="py-3.5 px-6 font-reference text-xs uppercase tracking-wider text-[#8D592C]">
                    Supporting Activity
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D8D9D0]">
                {activePlan.schedule.map((row) => (
                  <tr key={row.day} className="hover:bg-[#F8F5ED]/60 transition-colors">
                    <td className="py-4 px-6 font-semibold text-[#103E46] whitespace-nowrap">
                      {row.day}
                    </td>
                    <td className="py-4 px-6 text-[#20282A] font-medium">{row.primary}</td>
                    <td className="py-4 px-6 text-[#303B3D]">{row.supporting}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <DemoNotice className="mt-6">{PLANNER_DISCLAIMER}</DemoNotice>
      </div>
    </section>
  );
}

export default WeeklyPreparationPlanner;
