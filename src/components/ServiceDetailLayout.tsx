import React, { useState } from 'react';
import { Service } from '../types';
import { SERVICES_DATA } from '../data';
import { 
  ArrowLeft, Check, Clock, Tag, ShieldCheck, 
  Sparkles, ArrowRight, Briefcase, FileSpreadsheet, 
  ChevronRight, Lock, User, Mail, Phone, Building, Info
} from 'lucide-react';

interface ServiceDetailLayoutProps {
  service: Service;
  onBack: () => void;
  onBookConsultation: (serviceTitle: string) => void;
}

export default function ServiceDetailLayout({ service, onBack, onBookConsultation }: ServiceDetailLayoutProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: `Inquiry regarding: ${service.title}. Setup parameters and initiate professional statutory retainer support.`
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // Mimic real lead transmission and trigger standard consultation flow
    setTimeout(() => {
      onBookConsultation(`${service.title} - Free Consultant Query. Contact Lead: ${formData.name}`);
    }, 800);
  };

  const handleServiceClick = (id: string) => {
    window.history.pushState({ serviceId: id }, "", `/services/${id}`);
    window.dispatchEvent(new PopStateEvent('popstate', { state: { serviceId: id } }));
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  // Get active related services from the same category
  const relatedServices = SERVICES_DATA.filter(svc => svc.category === service.category);

  return (
    <div id={`service-detail-view-${service.id}`} className="min-h-screen bg-[#FAFBFD] text-slate-800">
      
      {/* 1. HERO BANNER AREA (Deep Slate Blue background with subtle overlay) */}
      <div className="relative pt-32 pb-24 md:pb-28 bg-[#023C6C] text-white overflow-hidden">
        {/* Subtle dot-matrix overlay texture */}
        <div className="absolute inset-0 z-0 opacity-15 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px]" />
        <div className="absolute inset-0 z-0 bg-gradient-to-t from-[#011C34] via-[#023C6C]/90 to-transparent" />
        
        {/* Abstract organic sky blue light spot */}
        <div className="absolute -top-40 right-10 w-[600px] h-[600px] bg-sky-500/10 rounded-full blur-[150px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
          
          {/* Breadcrumb link */}
          <button 
            id="btn-back-to-practice-areas"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-[10px] font-mono font-bold uppercase tracking-widest text-emerald-300 hover:text-white transition-colors cursor-pointer mb-8 bg-white/5 hover:bg-white/10 px-4 py-2 rounded-full border border-white/10"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>← BACK TO ALL PRACTICE AREAS</span>
          </button>

          {/* Core metadata details */}
          <div className="space-y-4 max-w-4xl">
            {/* Badges: category tag and authority */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[9px] font-bold tracking-widest font-mono uppercase bg-emerald-500/20 text-emerald-300 px-3 py-1 rounded-full border border-emerald-400/20">
                {service.category.toUpperCase()} PRACTICES
              </span>
              <span className="text-[9px] font-bold tracking-widest font-mono uppercase bg-amber-500/20 text-amber-300 px-3 py-1 rounded-full border border-amber-400/20">
                {service.badge || 'POPULAR'}
              </span>
            </div>

            {/* Typography Large Title & Sweet Summary */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-serif font-medium tracking-tight text-white leading-tight">
              {service.title}
            </h1>
            
            <p className="text-slate-300 font-sans text-sm sm:text-base md:text-lg max-w-3xl leading-relaxed font-normal">
              {service.shortDescription}
            </p>
          </div>

        </div>
      </div>

      {/* 2. MAIN BODY 2-COLUMN ASYMMETRIC LAYOUT (Fluid, Less Boxy) */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* LEFT CONTENT COLUMN (Width: ~66% / 8 Columns out of 12) */}
          <div className="lg:col-span-8 space-y-14">
            
            {/* Top row: Related Services Sub-Menu & 3-Step Timeline */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch pt-2">
              
              {/* Left-aligned vertical sub-menu "Related Services" */}
              <div className="md:col-span-5 bg-[#F0F6FA] p-5 rounded-2xl border border-slate-200/60 flex flex-col justify-between">
                <div>
                  <span className="block text-[10px] font-bold tracking-widest text-[#023C6C] font-mono uppercase mb-4">
                    RELATED SERVICES
                  </span>
                  <div className="space-y-1.5">
                    {relatedServices.map((svc) => (
                      <button
                        key={svc.id}
                        onClick={() => handleServiceClick(svc.id)}
                        className={`w-full text-left font-sans text-xs py-2 px-3 rounded-lg flex items-center justify-between transition-all font-medium ${
                          svc.id === service.id 
                            ? 'bg-[#023C6C] text-white shadow-sm' 
                            : 'text-slate-650 hover:bg-slate-200/70 text-slate-700'
                        }`}
                      >
                        <span className="truncate pr-1">{svc.title}</span>
                        <ChevronRight className={`w-3.5 h-3.5 shrink-0 ${svc.id === service.id ? 'text-emerald-300' : 'text-slate-400'}`} />
                      </button>
                    ))}
                  </div>
                </div>
                
                <p className="text-[10px] text-slate-400 mt-6 pt-3 border-t border-slate-200/50 font-mono leading-normal">
                  Expert assistance validated by Senior Partners.
                </p>
              </div>

              {/* Right of submenu: Horizontal 3-step timeline connected by dotted lines */}
              <div className="md:col-span-7 bg-white p-5 rounded-2xl border border-slate-200/60 flex flex-col justify-center">
                <span className="block text-[10px] font-bold tracking-widest text-slate-400 font-mono uppercase mb-6">
                  ADVISORY DELIVERY TIMELINE
                </span>
                
                <div className="grid grid-cols-3 gap-3 relative">
                  {/* Subtle dotted connector line */}
                  <div className="absolute top-[14px] left-[15%] right-[15%] h-0.5 border-t border-dashed border-slate-200 z-0" />
                  
                  <div className="text-center relative z-10 flex flex-col items-center">
                    <div className="h-7 w-7 rounded-full bg-[#023C6C] text-white flex items-center justify-center font-mono text-xs font-bold font-sans shadow">
                      1
                    </div>
                    <span className="block text-[10px] font-bold text-slate-800 font-mono uppercase mt-2">Dossier</span>
                    <span className="block text-[9px] text-slate-400 mt-0.5 leading-tight">Scope & document compilation</span>
                  </div>

                  <div className="text-center relative z-10 flex flex-col items-center">
                    <div className="h-7 w-7 rounded-full bg-[#023C6C] text-white flex items-center justify-center font-mono text-xs font-bold font-sans shadow">
                      2
                    </div>
                    <span className="block text-[10px] font-bold text-slate-800 font-mono uppercase mt-2">Audit</span>
                    <span className="block text-[9px] text-slate-400 mt-0.5 leading-tight">Verification desk review</span>
                  </div>

                  <div className="text-center relative z-10 flex flex-col items-center">
                    <div className="h-7 w-7 rounded-full bg-emerald-500 text-white flex items-center justify-center font-mono text-xs font-bold font-sans shadow">
                      3
                    </div>
                    <span className="block text-[10px] font-bold text-[#023C6C] font-mono uppercase mt-2">Dispatch</span>
                    <span className="block text-[9px] text-slate-400 mt-0.5 leading-tight">Statutory filing validation</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Section A: Practice Scope & Core Objectives */}
            <div className="space-y-4">
              <span className="text-[10px] font-bold text-[#023C6C] font-mono tracking-widest uppercase block">
                PRACTICE SCOPE & CORE OBJECTIVES
              </span>
              
              {/* Open typographic heading & highly readable paragraph */}
              <h2 className="text-xl sm:text-2xl font-serif font-medium text-slate-950 tracking-tight leading-snug">
                {service.id.includes('registration') || service.id.includes('startup') ? (
                  "Making Company Registration Digital & Easier"
                ) : (
                  `Making ${service.title} Transparent & Systemic`
                )}
              </h2>
              
              <p className="text-slate-650 font-sans text-xs sm:text-sm leading-relaxed text-justify whitespace-pre-line max-w-4xl pt-1">
                {service.detailedDescription}
              </p>

              {/* Bottom Meta Badges inline with subtle dividers */}
              <div className="flex flex-wrap items-center gap-3 pt-6 border-t border-slate-200/60 font-mono text-[9px] font-extrabold">
                <span className="flex items-center gap-1 uppercase tracking-wider text-[#023C6C] bg-indigo-50/70 px-2.5 py-1 rounded border border-indigo-150">
                  <span className="h-1 w-1 rounded-full bg-indigo-500" />
                  SLA: {service.timeline || 'Monthly Oncoming'}
                </span>
                <span className="text-slate-300">|</span>
                <span className="flex items-center gap-1 uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded border border-emerald-150">
                  <span className="h-1 w-1 rounded-full bg-emerald-500" />
                  FEE: {service.estimatedFee || 'Custom Based on Volume'}
                </span>
                <span className="text-slate-300">|</span>
                <span className="flex items-center gap-1 uppercase tracking-wider text-slate-500 bg-slate-100 px-2.5 py-1 rounded">
                  ICAI Registered Desk
                </span>
              </div>
            </div>

            {/* Section B: "Our Operational Standards & Governance" */}
            <div className="space-y-4 pt-6 border-t border-slate-200/60">
              <span className="text-[10px] font-bold text-emerald-600 font-mono tracking-widest uppercase block">
                OUR OPERATIONAL STANDARDS & GOVERNANCE
              </span>
              <h3 className="text-xl font-serif text-slate-950 tracking-tight leading-snug">
                Rigorous Practice Safeguards
              </h3>
              <p className="leading-relaxed text-slate-600 font-normal mb-8 text-base md:text-lg text-justify">
                To insulate scaling enterprises from structural risks and administrative friction, our practice establishes a multi-layered governance routine for every corporate filing. Every dossier undergoes rigorous cross-checks across parallel partner desks prior to formal statutory dispatch, maintaining strict alignment with the latest Union Government directives to confidently preempt regulatory inquiries. This proactive architecture is backed by an automated compliance clock that flags critical institutional milestones well in advance, seamlessly transitioning completed records into a secure, accessible digital repository for permanent audit readiness.
              </p>
            </div>

            {/* Section C: "Scope of Corporate Deliverables & Outcomes" */}
            <div className="space-y-4 pt-6 border-t border-slate-200/60">
              <span className="text-[10px] font-bold text-[#023C6C] font-mono tracking-widest uppercase block">
                SCOPE OF CORPORATE DELIVERABLES & OUTCOMES
              </span>
              <h3 className="text-xl font-serif text-slate-950 tracking-tight leading-snug">
                Integrated Supervisory Architecture
              </h3>
              <p className="leading-relaxed text-slate-600 font-normal mb-8 text-base md:text-lg text-justify">
                Our comprehensive corporate practice assumes total structural accountability for your financial oversight, executing mandatory statutory and tax audits in precise accordance with the Companies Act and the Income Tax Act. Beyond basic compliance, we dive deep into internal workflows to eliminate operational leaking and bridge ERP vulnerabilities. For modern growth ventures, this protective framework extends to structuring complex transfer pricing matrices for global cross-border transactions and compiling meticulous forensic folders that preserve absolute investor trust during critical funding rounds.
              </p>
            </div>

            {/* Section D: "Documentation Catalog" (Structured dark blue container) */}
            <div className="bg-[#023C6C] text-white p-6 md:p-8 rounded-2xl border border-sky-950/20 shadow-md relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl pointer-events-none" />
              
              <h3 className="text-xs font-bold text-emerald-300 font-mono uppercase tracking-widest pb-3 border-b border-white/10 mb-4 flex items-center gap-2">
                <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
                DOCUMENTATION CATALOGREQUIRED
              </h3>
              
              <p className="text-white/70 text-xs font-sans mb-5 leading-normal">
                Please prepare these onboard materials for active statutory file routing:
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {service.documentsRequired && service.documentsRequired.map((doc, index) => (
                  <div key={index} className="flex items-start gap-3 bg-white/5 p-3 rounded-lg border border-white/5">
                    <span className="h-5 w-5 rounded-full bg-emerald-500/20 text-emerald-300 font-mono text-[10px] font-bold border border-emerald-400/20 flex items-center justify-center shrink-0 mt-0.5">
                      {index + 1}
                    </span>
                    <span className="text-xs text-white/95 font-sans leading-normal">
                      {doc}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* RIGHT SIDEBAR COLUMN (Width: ~33% / 4 Columns out of 12) */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
            
            {/* Sticky high-conversion lead capture container */}
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xl p-5 md:p-6 space-y-5">
              
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1 text-[9px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 border border-emerald-100 rounded-md font-mono uppercase tracking-wider">
                  <Sparkles className="w-2.5 h-2.5 text-emerald-500 shrink-0" />
                  HIGH RETAINER DEMAND
                </div>
                <h3 className="text-base font-bold text-slate-900 font-serif leading-snug">
                  Free Consultation by Expert
                </h3>
                <p className="text-[11px] text-slate-400 font-sans leading-relaxed">
                  Submit company details below. CA. Anil K.P. will audit your requirements and schedule a direct video consultation within 4 business hours.
                </p>
              </div>

              <div className="h-px bg-slate-100" />

              {submitted ? (
                <div className="py-8 text-center space-y-4">
                  <div className="h-12 w-12 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-500 mx-auto animate-bounce">
                    <Check className="w-5 h-5" />
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 font-serif">SLA Retainer Request Cached</h4>
                  <p className="text-[11px] text-slate-500 leading-normal max-w-xs mx-auto">
                    We have successfully mapped your workspace requirements under standard secure encryption. CA. Anil K.P. will follow up directly.
                  </p>
                  <button 
                    onClick={() => setSubmitted(false)}
                    className="text-[10px] font-mono font-bold text-[#023C6C] hover:underline uppercase tracking-wide mt-2"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3.5">
                  <div>
                    <label className="block text-[8px] font-bold font-mono uppercase text-slate-400 tracking-wider mb-1">
                      YOUR NAME / ADVISOR
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-3 w-3.5 h-3.5 text-slate-400" />
                      <input 
                        type="text" 
                        required
                        placeholder="e.g. John Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full bg-slate-50/50 border border-slate-200 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-800 font-sans focus:outline-none focus:border-[#023C6C] focus:bg-white transition-all duration-150"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[8px] font-bold font-mono uppercase text-slate-400 tracking-wider mb-1">
                      CORPORATE EMAIL
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 w-3.5 h-3.5 text-slate-400" />
                      <input 
                        type="email" 
                        required
                        placeholder="e.g. name@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        className="w-full bg-slate-50/50 border border-slate-200 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-800 font-sans focus:outline-none focus:border-[#023C6C] focus:bg-white transition-all duration-150"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[8px] font-bold font-mono uppercase text-slate-400 tracking-wider mb-1">
                      CONTACT NUMBER
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-3 w-3.5 h-3.5 text-slate-400" />
                      <input 
                        type="tel" 
                        required
                        placeholder="e.g. +91 98765 43210"
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        className="w-full bg-slate-50/50 border border-slate-200 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-800 font-sans focus:outline-none focus:border-[#023C6C] focus:bg-white transition-all duration-150"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[8px] font-bold font-mono uppercase text-slate-400 tracking-wider mb-1">
                      COMPANY LEGAL IDENTITY
                    </label>
                    <div className="relative">
                      <Building className="absolute left-3 top-3 w-3.5 h-3.5 text-slate-400" />
                      <input 
                        type="text" 
                        placeholder="e.g. Private Limited / LLP"
                        value={formData.company}
                        onChange={(e) => setFormData({...formData, company: e.target.value})}
                        className="w-full bg-slate-50/50 border border-slate-200 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-800 font-sans focus:outline-none focus:border-[#023C6C] focus:bg-white transition-all duration-150"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[8px] font-bold font-mono uppercase text-slate-400 tracking-wider mb-1">
                      REQUIREMENTS SCOPE SUMMARY
                    </label>
                    <textarea 
                      rows={2}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      className="w-full bg-slate-50/50 border border-slate-200 rounded-xl p-3 text-xs text-slate-800 font-sans focus:outline-none focus:border-[#023C6C] focus:bg-white transition-all duration-150 resize-none text-[11px]"
                    />
                  </div>

                  {/* Primary Professional Green Button matching high trust corporate brand */}
                  <button
                    type="submit"
                    className="w-full bg-[#22C55E] hover:bg-[#16a34a] text-white font-mono font-bold py-3 px-4 rounded-xl text-[11px] uppercase tracking-wider transition-all duration-200 shadow-md hover:shadow-lg flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>SECURE DIRECT CONSULTATION</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}

              <div className="pt-2 border-t border-slate-100 flex items-center justify-center gap-2 text-[9px] text-slate-400 font-mono">
                <Lock className="w-3 h-3 text-emerald-500 shrink-0" />
                <span>NDA ENCRYPTED SECURE CONNECTION</span>
              </div>

            </div>

            {/* Quick Contact hotline detail widget */}
            <div className="bg-slate-50 border border-slate-200/60 rounded-2xl p-4 text-center">
              <span className="block text-[8px] tracking-widest text-slate-400 font-mono font-bold uppercase">DIRECT OFFICE HELPLINE</span>
              <a 
                href="tel:+916360646164"
                className="block text-sm font-semibold text-[#023C6C] font-mono hover:underline mt-1"
              >
                +91 63606 46164
              </a>
              <span className="block text-[9px] text-slate-400 font-sans mt-0.5">Corporate Headquarters Desk (CA. Anil K.P.)</span>
            </div>

          </div>

        </div>
      </div>

    </div>
  );
}
