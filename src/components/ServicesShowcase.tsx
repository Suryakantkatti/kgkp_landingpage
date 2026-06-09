import React, { useState } from 'react';
import { SERVICES_DATA } from '../data';
import { Service } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Percent, FileText, FileCheck2, Building, Rocket, Calculator, HeartHandshake, LineChart,
  ChevronRight, ArrowRight, ShieldCheck, FileSpreadsheet, Clock, Check, X, ShieldAlert, Sparkles
} from 'lucide-react';

interface ServicesShowcaseProps {
  onSelectServiceForBooking: (serviceTitle: string) => void;
}

const getServiceIcon = (name: string) => {
  switch (name) {
    case 'ReceiptPercent': return <Percent className="w-6 h-6" />;
    case 'FileText': return <FileText className="w-6 h-6" />;
    case 'FileCheck2': return <FileCheck2 className="w-6 h-6" />;
    case 'Building': return <Building className="w-6 h-6" />;
    case 'Rocket': return <Rocket className="w-6 h-6" />;
    case 'Calculator': return <Calculator className="w-6 h-6" />;
    case 'HeartHandshake': return <HeartHandshake className="w-6 h-6" />;
    case 'LineChart': return <LineChart className="w-6 h-6" />;
    default: return <Calculator className="w-6 h-6" />;
  }
};

export default function ServicesShowcase({ onSelectServiceForBooking }: ServicesShowcaseProps) {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'taxation' | 'compliance' | 'audit' | 'advisory'>('all');
  const [activeServiceDetails, setActiveServiceDetails] = useState<Service | null>(null);

  const filteredServices = SERVICES_DATA.filter((svc) => {
    if (selectedCategory === 'all') return true;
    return svc.category === selectedCategory;
  });

  return (
    <section id="services" className="py-24 bg-[#F2F5F8] px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Block */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#023C6C]/10 text-[#023C6C] text-xs font-semibold tracking-wider uppercase mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            Advisory Catalog
          </div>
          <h2 className="text-3.5xl md:text-5xl font-display font-medium text-gray-950 tracking-tight leading-tight">
            Comprehensive business & <span className="italic font-normal text-[#023C6C]">tax practices.</span>
          </h2>
          <p className="text-base text-gray-500 max-w-2xl mx-auto mt-4 font-sans leading-relaxed">
            Avoid disjointed accounting providers. KGKP delivers fully integrated statutory audit, taxation, legal filings, and startup-exclusive exemptions on one clean platform.
          </p>
        </div>

        {/* Category Pill Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-14">
          {[
            { id: 'all', label: 'All Services' },
            { id: 'taxation', label: 'Taxation & Returns' },
            { id: 'compliance', label: 'Compliance & ROC' },
            { id: 'audit', label: 'Statutory Auditing' },
            { id: 'advisory', label: 'CFO & Advisory' }
          ].map((cat) => (
            <button
              key={cat.id}
              id={`tab-service-${cat.id}`}
              onClick={() => setSelectedCategory(cat.id as any)}
              className={`px-6 py-3 rounded-full text-xs font-bold transition-all uppercase tracking-wider cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-[#023C6C] text-white shadow-lg scale-[1.01]'
                  : 'bg-white text-gray-600 hover:text-gray-950 border border-gray-200 shadow-sm hover:border-gray-300 hover:scale-[1.01]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Dynamic Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredServices.map((svc) => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                key={svc.id}
                id={`card-service-${svc.id}`}
                className="bg-white rounded-3xl p-6 border border-gray-100 shadow-3xs hover:shadow-xs transition-shadow flex flex-col justify-between h-full relative group"
              >
                {/* Ribbon Tag */}
                {svc.badge && (
                  <span className="absolute top-4 right-4 bg-[#023C6C]/10 text-[#023C6C] text-3xs font-extrabold px-2.5 py-1 rounded-full uppercase tracking-wider">
                    {svc.badge}
                  </span>
                )}

                <div>
                  <div className="h-12 w-12 rounded-2xl bg-[#023C6C]/5 text-[#023C6C] flex items-center justify-center group-hover:bg-[#023C6C] group-hover:text-white transition-all duration-300 mb-6">
                    {getServiceIcon(svc.iconName)}
                  </div>

                  <h3 className="text-lg font-display font-bold text-gray-950 mb-2 group-hover:text-[#023C6C] transition-colors">
                    {svc.title}
                  </h3>

                  <p className="text-xs text-gray-500 font-sans leading-relaxed mb-6">
                    {svc.shortDescription}
                  </p>
                </div>

                <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-3xs font-semibold text-gray-400 font-mono uppercase tracking-wider">
                    {svc.timeline}
                  </span>

                  <button
                    id={`btn-service-show-more-${svc.id}`}
                    onClick={() => setActiveServiceDetails(svc)}
                    className="p-1 rounded-full bg-gray-50 text-gray-600 group-hover:bg-[#023C6C]/10 group-hover:text-[#023C6C] transition-all cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Detailed Service Overlay Drawer / Modal */}
        <AnimatePresence>
          {activeServiceDetails && (
            <div id="service-modal-overlay" className="fixed inset-0 bg-gray-950/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 15 }}
                id="service-modal-content"
                className="bg-white rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl relative max-h-[90vh] flex flex-col"
              >
                {/* Header banner */}
                <div className="bg-[#023C6C] p-6 text-white flex items-start justify-between relative shrink-0">
                  <div className="absolute top-0 right-0 w-44 h-44 bg-white/5 rounded-full blur-2xl pointer-events-none" />
                  <div className="flex gap-4 items-center">
                    <div className="h-12 w-12 rounded-2xl bg-white/15 flex items-center justify-center">
                      {getServiceIcon(activeServiceDetails.iconName)}
                    </div>
                    <div>
                      <span className="text-3xs font-extrabold tracking-widest text-emerald-300 uppercase block font-mono">
                        {activeServiceDetails.category} PRACTICES
                      </span>
                      <h3 className="text-xl font-display font-bold mt-1 max-w-md leading-tight">
                        {activeServiceDetails.title}
                      </h3>
                    </div>
                  </div>
                  <button
                    id="btn-close-service-modal"
                    onClick={() => setActiveServiceDetails(null)}
                    className="p-1 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer shrink-0"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Body scroll */}
                <div className="p-6 md:p-8 overflow-y-auto space-y-6">
                  <div>
                    <h4 className="text-xs font-bold text-[#023C6C] uppercase tracking-wider mb-2 font-mono">
                      Service Description & Scope
                    </h4>
                    <p className="text-sm text-gray-600 font-sans leading-relaxed">
                      {activeServiceDetails.detailedDescription}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Checklist */}
                    <div className="bg-[#F2F5F8] p-5 rounded-2xl border border-gray-100">
                      <h5 className="text-xs font-bold text-gray-900 uppercase tracking-wide mb-3 flex items-center gap-1.5">
                        <ShieldCheck className="w-4.5 h-4.5 text-[#023C6C]" />
                        Professional Deliverables
                      </h5>
                      <ul className="space-y-2.5">
                        {activeServiceDetails.checklist.map((item, index) => (
                          <li key={index} className="flex items-start gap-2 text-xs text-gray-600 leading-normal">
                            <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Documents Required */}
                    <div className="bg-[#F2F5F8] p-5 rounded-2xl border border-gray-100">
                      <h5 className="text-xs font-bold text-gray-900 uppercase tracking-wide mb-3 flex items-center gap-1.5">
                        <FileSpreadsheet className="w-4.5 h-4.5 text-[#023C6C]" />
                        Documents Required
                      </h5>
                      <ul className="space-y-2.5">
                        {activeServiceDetails.documentsRequired.map((doc, index) => (
                          <li key={index} className="flex items-start gap-2 text-xs text-gray-600 leading-normal">
                            <span className="font-mono text-3xs font-bold bg-white text-gray-400 border border-gray-200 h-4 w-4 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                              {index + 1}
                            </span>
                            <span>{doc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Summary row */}
                  <div className="flex flex-wrap gap-4 items-center justify-between p-4 bg-emerald-50 rounded-2xl border border-emerald-100">
                    <div className="flex gap-3 items-center text-emerald-950">
                      <Clock className="w-5 h-5 text-emerald-600 shrink-0" />
                      <div>
                        <span className="text-3xs font-semibold text-emerald-800 font-mono uppercase tracking-wider block">
                          ESTIMATED SERVICE TIMELINE
                        </span>
                        <span className="text-sm font-bold font-sans">
                          {activeServiceDetails.timeline}
                        </span>
                      </div>
                    </div>
                    <div>
                      <span className="text-3xs font-semibold text-emerald-800 font-mono uppercase tracking-wider block text-left md:text-right">
                        PRICING MODEL
                      </span>
                      <span className="text-sm font-bold text-emerald-700 bg-emerald-100/50 px-2 py-0.5 rounded-lg border border-emerald-200 block w-fit">
                        {activeServiceDetails.estimatedFee}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Footer action */}
                <div className="p-4 bg-gray-50 border-t border-gray-100 flex items-center justify-end gap-3 shrink-0">
                  <button
                    id="btn-modal-cancel"
                    onClick={() => setActiveServiceDetails(null)}
                    className="px-4 py-2 text-xs font-bold text-gray-500 hover:text-gray-800 cursor-pointer"
                  >
                    Close
                  </button>
                  <button
                    id="btn-modal-book-services"
                    onClick={() => {
                      onSelectServiceForBooking(activeServiceDetails.title);
                      setActiveServiceDetails(null);
                    }}
                    className="bg-[#023C6C] text-white hover:bg-[#023C6C]/95 font-bold text-xs py-2.5 px-6 rounded-full flex items-center gap-1.5 transition-all cursor-pointer shadow-md hover:scale-[1.01]"
                  >
                    <span>Request Custom Quote</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
