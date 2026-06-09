import React, { useState } from 'react';
import { COMPLIANCE_DATES } from '../data';
import { ComplianceDue } from '../types';
import { CalendarDays, AlertTriangle, Search, Info, Clock, Bell, HelpCircle } from 'lucide-react';

interface ComplianceCalendarProps {
  onScheduleQuery: (topic: string) => void;
}

export default function ComplianceCalendar({ onScheduleQuery }: ComplianceCalendarProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState<'all' | 'critical' | 'gst' | 'tax' | 'mca'>('all');

  // Base system date: May 24, 2026
  const CURRENT_DATE = new Date('2026-05-24T20:15:53Z');

  // Days remaining calculation
  const getDaysRemaining = (dueDateStr: string): number => {
    const due = new Date(dueDateStr);
    const differenceInTime = due.getTime() - CURRENT_DATE.getTime();
    const days = Math.ceil(differenceInTime / (1000 * 3600 * 24));
    return days;
  };

  const getDaysColor = (days: number): string => {
    if (days <= 7) return 'text-rose-600 bg-rose-50 border-rose-100';
    if (days <= 30) return 'text-amber-600 bg-amber-50 border-amber-100';
    return 'text-emerald-600 bg-emerald-50 border-emerald-100';
  };

  // Filters logic
  const filteredDates = COMPLIANCE_DATES.filter((item) => {
    const matchesSearch =
      item.formName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.act.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase());

    const daysRemaining = getDaysRemaining(item.dueDate);

    let matchesTab = true;
    if (activeTab === 'critical') {
      matchesTab = daysRemaining <= 15;
    } else if (activeTab === 'gst') {
      matchesTab = item.act.includes('GST');
    } else if (activeTab === 'tax') {
      matchesTab = item.act.includes('Income Tax');
    } else if (activeTab === 'mca') {
      matchesTab = item.act.includes('Companies Act');
    }

    return matchesSearch && matchesTab;
  });

  return (
    <section id="insights" className="py-24 bg-white border-y border-gray-100 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#023C6C]/10 text-[#023C6C] text-xs font-semibold uppercase tracking-wider mb-3">
              <CalendarDays className="w-3.5 h-3.5" />
              Corporate Calendar
            </div>
            <h2 className="text-3.5xl md:text-5xl font-display font-medium text-gray-950 tracking-tight leading-tight">
              Upcoming <span className="italic font-normal text-[#023C6C]">Compliance Calendar</span>
            </h2>
            <p className="text-gray-500 mt-3 max-w-2xl font-sans text-base">
              Monitor active tax, audit and corporate submission timelines. Avoid penalties with KGKP’s absolute timeliness assurances.
            </p>
          </div>

          <div className="relative w-full lg:max-w-sm">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-gray-400" />
            </div>
            <input
              id="input-compliance-search"
              type="text"
              placeholder="Search forms, acts, or penalties..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="block w-full pl-10 pr-4 py-3 border border-gray-200 rounded-2xl bg-[#F2F5F8] text-sm text-gray-950 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#023C6C] focus:border-[#023C6C] transition-all"
            />
          </div>
        </div>

        {/* Tab filters bar */}
        <div className="flex flex-wrap items-center gap-2 mb-8 border-b border-gray-100 pb-4">
          {[
            { id: 'all', label: 'All Due Dates' },
            { id: 'critical', label: 'Urgent (Next 15 Days)' },
            { id: 'gst', label: 'GST Returns' },
            { id: 'tax', label: 'Income Tax & TDS' },
            { id: 'mca', label: 'MCA / ROC Corporate' }
          ].map((tab) => (
            <button
              key={tab.id}
              id={`tab-compliance-${tab.id}`}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-5 py-2.5 text-xs font-bold uppercase tracking-wider rounded-full transition-all cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#023C6C] text-white shadow-sm'
                  : 'bg-white text-gray-500 hover:text-gray-950 hover:bg-slate-50 border border-gray-150'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Grid List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDates.length > 0 ? (
            filteredDates.map((item) => {
              const days = getDaysRemaining(item.dueDate);
              const colorClasses = getDaysColor(days);
              const isUrgent = days <= 15;

              return (
                <div
                  key={item.id}
                  id={`card-compliance-${item.id}`}
                  className={`bg-[#F2F5F8]/70 rounded-3xl p-6 border-2 transition-all hover:shadow-xs flex flex-col justify-between ${
                    isUrgent ? 'border-rose-100 hover:border-rose-200' : 'border-slate-100 hover:border-slate-200'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <div>
                        <span className="font-mono text-xs font-bold text-[#023C6C] bg-[#023C6C]/10 px-2 py-0.5 rounded-md uppercase tracking-wider block w-fit">
                          {item.act}
                        </span>
                        <h3 className="text-lg font-display font-bold text-gray-950 mt-2 leading-tight">
                          {item.formName}
                        </h3>
                      </div>

                      <div className={`px-3 py-1.5 rounded-2xl border text-center font-mono font-bold text-xs shrink-0 ${colorClasses}`}>
                        {days > 0 ? `${days} Days Left` : days === 0 ? 'Today' : 'Overdue'}
                      </div>
                    </div>

                    <p className="text-xs text-gray-600 font-sans leading-relaxed mb-4">
                      {item.description}
                    </p>

                    <div className="bg-white/80 backdrop-blur-xs rounded-2xl p-4 border border-gray-100 mt-4">
                      <div className="flex gap-2 items-start text-xs text-rose-700">
                        <AlertTriangle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                        <div>
                          <span className="font-bold">Penalties for Delay:</span>{' '}
                          <span className="text-gray-600 font-sans">{item.penaltyDescription}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 mt-6 border-t border-gray-200/50 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-1.5 text-3xs text-gray-400 font-mono">
                      <Clock className="w-3.5 h-3.5 text-gray-400" />
                      <span>DUE: {new Date(item.dueDate).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric'
                      })}</span>
                    </div>

                    <button
                      id={`btn-remind-${item.id}`}
                      onClick={() => onScheduleQuery(`Compliance Inquiry for ${item.formName} (${item.act})`)}
                      className="px-4 py-1.5 rounded-full border border-[#023C6C] hover:bg-[#023C6C] hover:text-white text-[#023C6C] text-xs font-semibold transition-all flex items-center gap-1 cursor-pointer"
                    >
                      <Bell className="w-3 h-3" />
                      Inquire
                    </button>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="col-span-full py-16 text-center">
              <CalendarDays className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-bold text-gray-700">No upcoming compliance dates found</h3>
              <p className="text-sm text-gray-400 mt-1">Adjust your filters or try a different search word.</p>
            </div>
          )}
        </div>

        {/* Dynamic Warning Notification */}
        <div className="mt-12 bg-amber-50 rounded-3xl p-6 border border-amber-100 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xs">
          <div className="flex gap-4 items-start text-amber-950">
            <AlertTriangle className="w-6 h-6 text-amber-600 shrink-0 mt-1" />
            <div>
              <h4 className="text-base font-bold font-display">Are you tracking your TDS and GST liabilities accurately?</h4>
              <p className="text-sm text-amber-800 font-sans mt-1 max-w-3xl leading-relaxed">
                MCA and Income Tax authorities have introduced rigid real-time tracing metrics. Submitting incorrect calculations can trigger immediate legal scrutiny and direct disallowances of Input Tax Credits.
              </p>
            </div>
          </div>
          <button
            id="btn-calendar-warning-action"
            onClick={() => onScheduleQuery('Audit Check & Compliance Scan')}
            className="px-6 py-3.5 bg-[#023C6C] text-white hover:bg-[#023C6C]/90 rounded-full text-xs font-bold transition-all shrink-0 cursor-pointer shadow-md hover:scale-[1.01]"
          >
            Schedule Free Compliance Scan
          </button>
        </div>
      </div>
    </section>
  );
}
