import React from 'react';
import { ArrowRight, ShieldCheck, TrendingUp, Users, Building, FileCheck } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroProps {
  onOpenBooking: () => void;
  onExploreServices: () => void;
}

export default function Hero({ onOpenBooking, onExploreServices }: HeroProps) {
  return (
    <section 
      id="hero-section" 
      className="relative min-h-screen flex items-center justify-center pt-28 overflow-hidden bg-[#023C6C]"
    >
      {/* PROFESSIONAL HERO BACKGROUND IMAGE WITH ACCORDANCE TO SKILL */}
      <img
        src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200"
        alt="Confident Business Advisor Meeting"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover object-center opacity-40 select-none"
      />

      {/* GRADIENT OVERLAYS */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#011a31] via-transparent to-transparent opacity-95 pointer-events-none" />
      
      {/* BOTTOM ELEVATED WHITE OVERLAY TRANSITION */}
      <div className="absolute bottom-0 inset-x-0 h-40 bg-gradient-to-t from-[#F2F5F8] to-transparent pointer-events-none" />

      {/* Hero Content Contain */}
      <div className="relative max-w-7xl mx-auto px-4 md:px-8 py-20 z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Copy Column */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Regulatory badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex gap-3 items-center"
            >
              <div className="w-12 h-1 bg-white/30 rounded-full" />
              <span className="text-white/70 font-mono text-[10px] font-bold uppercase tracking-[0.2em] flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                ICAI Registered Firms Practice Group
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-5xl md:text-6xl lg:text-7xl font-display text-white tracking-tight leading-[1.1]"
            >
              Financial clarity for <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/40 italic font-medium">modern businesses.</span>
            </motion.h1>

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-lg md:text-xl text-white/70 font-sans max-w-2xl leading-relaxed"
            >
              Smart taxation, compliance, audit, and advisory services designed specifically for startups, founders, and scaling companies looking for precision and trust.
            </motion.p>

            {/* Call to Actions */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-6 pt-2"
            >
              <button
                id="hero-btn-book-consult"
                onClick={onOpenBooking}
                className="bg-white text-[#023C6C] px-8 py-4 rounded-full font-bold text-base shadow-2xl hover:scale-105 transition-all duration-300 cursor-pointer flex items-center justify-center gap-2 group"
              >
                Book Consultation
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>

              <button
                id="hero-btn-explore-services"
                onClick={onExploreServices}
                className="border border-white/30 text-white px-8 py-4 rounded-full font-bold text-base hover:bg-white/10 transition-all duration-300 cursor-pointer flex items-center justify-center gap-2"
              >
                Explore Services
              </button>
            </motion.div>

            {/* Value Indicators bar */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-8 border-t border-white/10 max-w-xl"
            >
              <div className="space-y-1">
                <span className="block font-display text-3xl font-bold text-white">150+</span>
                <span className="block text-[10px] text-white/40 font-bold tracking-widest uppercase">Active Startups</span>
              </div>
              <div className="space-y-1">
                <span className="block font-display text-3xl font-bold text-white">₹2.4B</span>
                <span className="block text-[10px] text-white/40 font-bold tracking-widest uppercase">Capital Advisory</span>
              </div>
              <div className="space-y-1 col-span-2 sm:col-span-1">
                <span className="block font-display text-3xl font-bold text-white">98%</span>
                <span className="block text-[10px] text-white/40 font-bold tracking-widest uppercase">Retention Rate</span>
              </div>
            </motion.div>

          </div>

          {/* Value Propositions overlay cards */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, x: 20 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="bg-white/95 backdrop-blur-md rounded-3xl p-6 md:p-8 shadow-2xl border border-white/20 text-gray-950 space-y-6"
            >
              <h3 className="text-xl font-display font-extrabold tracking-tight text-[#023C6C] border-b border-gray-100 pb-4">
                The KGKP Assurance
              </h3>

              <div className="space-y-5">
                {[
                  {
                    icon: <ShieldCheck className="w-5 h-5 text-emerald-500 shrink-0" />,
                    title: 'Strategic Tax Savings Under ICAI Norms',
                    desc: 'Fully legal optimization pathways tailored for corporate and non-profit scopes.'
                  },
                  {
                    icon: <TrendingUp className="w-5 h-5 text-emerald-500 shrink-0" />,
                    title: 'Real-time Investor Readiness Reports',
                    desc: 'We format your ledger balance records to withstand quick seed round due diligence.'
                  },
                  {
                    icon: <Building className="w-5 h-5 text-emerald-500 shrink-0" />,
                    title: 'Unified Corporate Secretary Support',
                    desc: 'ROC annual filing, Board meetings, resolution drafting, dynamic director appointments.'
                  }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-4 items-start">
                    <div className="p-2 rounded-xl bg-[#023C6C]/5 text-[#023C6C]">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-gray-900 leading-tight">
                        {item.title}
                      </h4>
                      <p className="text-xs text-gray-500 mt-1 leading-normal font-sans">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <button
                  id="hero-value-action-btn"
                  onClick={onOpenBooking}
                  className="w-full bg-[#023C6C] hover:bg-[#023C6C]/90 text-white font-bold text-xs py-3.5 px-6 rounded-full flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-md"
                >
                  <span>Request Business Assessment</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
