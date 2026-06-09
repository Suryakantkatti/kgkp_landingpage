import React, { useState } from 'react';
import { INDUSTRIES_DATA } from '../data';
import { Industry } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { Laptop, ShoppingBag, Factory, Stethoscope, Home, Heart, ShieldAlert, CheckCircle2, ArrowRight, Lightbulb, Users } from 'lucide-react';

interface IndustriesExpertiseProps {
  onInquireIndustry: (industryTitle: string) => void;
}

const getIndustryIcon = (name: string) => {
  switch (name) {
    case 'Laptop': return <Laptop className="w-6 h-6" />;
    case 'ShoppingBag': return <ShoppingBag className="w-6 h-6" />;
    case 'Factory': return <Factory className="w-6 h-6" />;
    case 'Stethoscope': return <Stethoscope className="w-6 h-6" />;
    case 'Home': return <Home className="w-6 h-6" />;
    case 'Heart': return <Heart className="w-6 h-6" />;
    default: return <Laptop className="w-6 h-6" />;
  }
};

export default function IndustriesExpertise({ onInquireIndustry }: IndustriesExpertiseProps) {
  const [selectedIndustry, setSelectedIndustry] = useState<Industry>(INDUSTRIES_DATA[0]);

  return (
    <section id="industries" className="py-24 bg-[#F2F5F8] px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Section header */}
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#023C6C]/10 text-[#023C6C] text-xs font-semibold uppercase tracking-wider mb-3">
            <Users className="w-3.5 h-3.5" />
            Sectoral Practices
          </div>
          <h2 className="text-3.5xl md:text-5xl font-display font-medium text-gray-950 tracking-tight leading-tight">
            Specialized <span className="italic font-normal text-[#023C6C]">sector methodologies.</span>
          </h2>
          <p className="text-gray-500 mt-4 max-w-2.5xl text-base leading-relaxed">
            Standard accounting generalists fail to grasp domain-specific compliance challenges. KGKP structures dedicated groups experienced in dynamic digital and capital environments.
          </p>
        </div>

        {/* Dynamic Selector Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left list trigger cards */}
          <div className="lg:col-span-4 space-y-3">
            {INDUSTRIES_DATA.map((ind) => (
              <button
                key={ind.id}
                id={`btn-industry-select-${ind.id}`}
                onClick={() => setSelectedIndustry(ind)}
                className={`w-full text-left p-5 rounded-2xl border transition-all flex items-center justify-between group cursor-pointer ${
                  selectedIndustry.id === ind.id
                    ? 'bg-[#023C6C] border-[#023C6C] text-white shadow-md'
                    : 'bg-white border-gray-150 text-gray-950 hover:bg-gray-50 hover:border-gray-300 shadow-3xs'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className={`p-2.5 rounded-xl transition-all ${
                    selectedIndustry.id === ind.id ? 'bg-white/15 text-white' : 'bg-[#023C6C]/5 text-[#023C6C]'
                  }`}>
                    {getIndustryIcon(ind.iconName)}
                  </div>
                  <span className="text-sm font-bold tracking-tight">
                    {ind.title}
                  </span>
                </div>
                <ArrowRight className={`w-4 h-4 transition-transform ${
                  selectedIndustry.id === ind.id ? 'text-white translate-x-0.5' : 'text-gray-300 group-hover:text-gray-400'
                }`} />
              </button>
            ))}
          </div>

          {/* Right details content view */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedIndustry.id}
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                transition={{ duration: 0.25 }}
                className="bg-white rounded-3xl p-6 md:p-8 border border-white/50 h-full flex flex-col justify-between shadow-2xs"
              >
                <div>
                  <div className="flex items-center gap-3.5 mb-6">
                    <div className="h-12 w-12 rounded-2xl bg-[#023C6C]/10 text-[#023C6C] flex items-center justify-center shrink-0">
                      {getIndustryIcon(selectedIndustry.iconName)}
                    </div>
                    <div>
                      <span className="text-3xs font-bold text-gray-400 font-mono tracking-wider block uppercase">
                        SECTOR SPECIALIZATION
                      </span>
                      <h3 className="text-xl md:text-2xl font-display font-medium text-gray-950 mt-0.5 leading-tight italic">
                        {selectedIndustry.title}
                      </h3>
                    </div>
                  </div>

                  <p className="text-sm md:text-base text-gray-650 leading-relaxed font-sans mb-8">
                    {selectedIndustry.description}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-6">
                    {/* Challenges block */}
                    <div className="space-y-4">
                      <h4 className="text-xs font-bold text-rose-800 bg-rose-50 px-3 py-1.5 rounded-xl flex items-center gap-2 w-fit font-mono tracking-wide">
                        <ShieldAlert className="w-4 h-4 text-rose-500" />
                        SECTOR BOTTLENECKS
                      </h4>
                      <ul className="space-y-3">
                        {selectedIndustry.challenges.map((challenge, idx) => (
                          <li key={idx} className="flex gap-2 text-xs text-gray-600 leading-normal items-start font-sans">
                            <span className="text-rose-500 font-bold leading-none shrink-0 text-sm mt-0.5">•</span>
                            <span>{challenge}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Solutions block */}
                    <div className="space-y-4">
                      <h4 className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3 py-1.5 rounded-xl flex items-center gap-2 w-fit font-mono tracking-wide">
                        <Lightbulb className="w-4 h-4 text-emerald-500" />
                        KGKP ENABLERS
                      </h4>
                      <ul className="space-y-3">
                        {selectedIndustry.solutions.map((solution, idx) => (
                          <li key={idx} className="flex gap-2 text-xs text-gray-600 leading-normal items-start font-sans">
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                            <span>{solution}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-6">
                  <div className="text-xs text-gray-400 font-sans leading-relaxed">
                    Need professional representation or structural mapping for {selectedIndustry.title}? Let’s schedule an assessment.
                  </div>
                  <button
                    id="btn-industry-inquire-action"
                    onClick={() => onInquireIndustry(`${selectedIndustry.title} Advisory Inquiry`)}
                    className="px-6 py-3.5 bg-[#023C6C] hover:bg-[#023C6C]/90 text-white text-xs font-bold rounded-full transition-all cursor-pointer whitespace-nowrap shrink-0 shadow-md hover:scale-[1.01]"
                  >
                    Assess Our Practice
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
