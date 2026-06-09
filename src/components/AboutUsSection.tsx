import React from 'react';
import { ShieldCheck } from 'lucide-react';

export default function AboutUsSection() {
  return (
    <section id="about-us" className="bg-[#023C6C] text-white relative overflow-hidden">
      {/* Container holding the 50/50 responsive grid split */}
      <div className="w-full grid grid-cols-1 md:grid-cols-2 items-stretch min-h-[550px] overflow-hidden">
        
        {/* LEFT SIDE CANVAS: Rich editorial content */}
        <div className="bg-[#023C6C] p-8 md:p-16 lg:p-20 flex flex-col justify-center space-y-10 relative z-10">
          
          {/* Section Indicator tag */}
          <div className="space-y-2">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#22C55E] block">
              WHO WE ARE
            </span>
            <div className="h-0.5 w-12 bg-[#22C55E]" />
          </div>

          {/* Headline Heading */}
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif font-light tracking-tight leading-tight max-w-2xl text-white">
            We Make Compliance Easy with <span className="font-semibold text-emerald-300 font-serif">Guaranteed Results</span> & <span className="italic font-normal">Peace of Mind.</span>
          </h2>

          {/* Editorial Paragraph */}
          <p className="text-slate-250 font-sans text-sm md:text-base leading-relaxed text-justify max-w-2xl font-light">
            KGKP Consultancy is a premium partnership firm of Chartered Accountants, financial analysts, and corporate secretaries. We blend rigorous statutory compliance rules with slick modern tech frameworks to keep startups, founders, and enterprises safe and audit-ready.
          </p>

          {/* Metrics, custom progress bars, and the Green Callout Container */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-4 items-start">
            
            {/* Brand Metric Progress Bars */}
            <div className="space-y-5">
              
              {/* Metric 1 */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs font-mono font-bold text-slate-200">
                  <span>SAVING TIME</span>
                  <span className="text-[#22C55E]">95%</span>
                </div>
                <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-[#22C55E] rounded-full" style={{ width: '95%' }} />
                </div>
              </div>

              {/* Metric 2 */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs font-mono font-bold text-slate-200">
                  <span>TRUSTED COMPANY</span>
                  <span className="text-[#22C55E]">98%</span>
                </div>
                <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-[#22C55E] rounded-full" style={{ width: '98%' }} />
                </div>
              </div>

              {/* Metric 3 */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs font-mono font-bold text-slate-200">
                  <span>UP-TO-DATE SOLUTIONS</span>
                  <span className="text-[#22C55E]">100%</span>
                </div>
                <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-[#22C55E] rounded-full" style={{ width: '100%' }} />
                </div>
              </div>

            </div>

            {/* Core Highlight Box (bg-[#22C55E] text-[#023C6C]) */}
            <div className="bg-[#22C55E] text-[#023C6C] p-6 rounded-2xl relative shadow-lg flex flex-col justify-between space-y-4">
              <div className="h-10 w-10 bg-[#023C6C]/10 rounded-xl flex items-center justify-center text-[#023C6C]">
                <ShieldCheck className="w-5 h-5 shrink-0" />
              </div>
              <p className="text-xs md:text-sm font-sans font-bold leading-relaxed text-[#023C6C]">
                You focus on your business, we deliver bespoke compliance suggestions.
              </p>
            </div>

          </div>

          {/* Primary CTA Button (Bottom left) */}
          <div className="pt-4">
            <button 
              id="btn-about-know-more"
              onClick={() => {
                const element = document.getElementById('contact-form-block') || document.getElementById('footer-office-address');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="inline-flex bg-[#22C55E] hover:bg-[#1ca850] text-white font-mono font-bold px-8 py-3.5 rounded text-xs tracking-widest uppercase transition-colors shadow-md hover:shadow-lg cursor-pointer"
            >
              Know More
            </button>
          </div>

        </div>

        {/* RIGHT SIDE CANVAS: Fixed full-height office boardroom visual layout */}
        <div className="relative w-full h-full min-h-[350px] md:min-h-full overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1759310610480-48649b55fbdf?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
            alt="KGKP Corporate Advisors and Partners Workspace" 
            className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-500 hover:scale-102"
          />
          {/* Subtle gradient transitions for elegant corporate overlay depth */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#023C6C]/20 to-transparent pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#011C34]/40 via-transparent to-transparent pointer-events-none" />
          
          {/* Regulatory details tag over layout */}
          <div className="absolute bottom-6 right-6 bg-[#011C34]/85 backdrop-blur-md text-white px-5 py-3 rounded-xl border border-white/10 text-right z-20">
            <span className="block text-[8px] font-bold text-emerald-300 font-mono uppercase tracking-widest">ICAI REGISTERED</span>
            <span className="block text-xs font-mono font-bold mt-0.5">FRN: 326715E / 2026</span>
          </div>
        </div>

      </div>
    </section>
  );
}
