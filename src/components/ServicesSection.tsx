import React from 'react';
import { 
  Percent, FileText, FileCheck2, Building, Rocket, 
  LineChart, ArrowRight 
} from 'lucide-react';

interface ServicesSectionProps {
  onSelectService: (serviceId: string) => void;
  onBookConsultation: (serviceTitle: string) => void;
}

const CORE_SERVICES = [
  {
    id: 'gst-filing',
    title: 'GST Filing & Registration',
    description: 'End-to-end GST return preparation, electronic filings, GSTR-2B compliance reconciliations, and strategic Input Tax Credit optimization.',
    icon: Percent,
    badge: 'STATUTORY',
    imageUrl: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1000&q=80',
    badgeStyle: 'text-indigo-700 bg-indigo-50 border-indigo-100',
    iconStyle: 'text-indigo-600 bg-indigo-50 border-indigo-100/50'
  },
  {
    id: 'income-tax',
    title: 'Income Tax & Statutory Taxation',
    description: 'Strategic tax planning and compliance, Advance Tax estimates, professional ITR formulations, and corporate regulatory representation.',
    icon: FileText,
    badge: 'TAXATION',
    imageUrl: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=1000&q=80',
    badgeStyle: 'text-[#023C6C] bg-slate-100 border-slate-200',
    iconStyle: 'text-[#023C6C] bg-slate-50 border-slate-100/85'
  },
  {
    id: 'audit-services',
    title: 'Audit & Assurance Services',
    description: 'Rigorous statutory audits, tax audits under Sec 44AB, and specialized internal controls evaluations for growing enterprises.',
    icon: FileCheck2,
    badge: 'ASSURANCE',
    imageUrl: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1000&q=80',
    badgeStyle: 'text-blue-700 bg-blue-50 border-blue-100',
    iconStyle: 'text-blue-600 bg-blue-50 border-blue-100/50'
  },
  {
    id: 'roc-compliance',
    title: 'ROC Compliance & Company Formations',
    description: 'Incorporations (Private Limited, OPC), recurring board resolutions, MCA annual returns (Form AOC-4, MGT-7), and director KYC filings.',
    icon: Building,
    badge: 'CORPORATE LAW',
    imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=80',
    badgeStyle: 'text-amber-700 bg-amber-50 border-amber-100',
    iconStyle: 'text-amber-600 bg-amber-50 border-amber-100/50'
  },
  {
    id: 'startup-registration',
    title: 'Startup Registration (MSME & DPIIT)',
    description: 'Obtaining DPIIT Start-up India recognition, MSME Udyam certifications, and preparing compliance dossiers for Sec 80-IAC tax holidays.',
    icon: Rocket,
    badge: 'INCENTIVES',
    imageUrl: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1000&q=80',
    badgeStyle: 'text-emerald-700 bg-emerald-50 border-emerald-100',
    iconStyle: 'text-emerald-600 bg-emerald-50 border-emerald-100/50'
  },
  {
    id: 'financial-advisory',
    title: 'Premium Financial Advisory',
    description: 'Corporate financial modeling, robust asset valuations, debt syndication documentation (CMA data), and cap-table growth advisory.',
    icon: LineChart,
    badge: 'ADVISORY',
    imageUrl: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1000&q=80',
    badgeStyle: 'text-purple-700 bg-purple-50/80 border-purple-100',
    iconStyle: 'text-purple-600 bg-purple-50 border-purple-100/50'
  }
];

export default function ServicesSection({ onSelectService, onBookConsultation }: ServicesSectionProps) {
  return (
    <section id="services" className="py-24 bg-[#FCFCFA] border-b border-slate-200/60 px-4 md:px-8 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-slate-100 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/3 w-[500px] h-[500px] bg-emerald-50/50 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header - Clean Left-to-Right layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16 md:mb-20">
          <div className="lg:col-span-5 space-y-2">
            <span className="inline-block text-xs font-semibold uppercase tracking-wider text-[#023C6C] border-b-2 border-emerald-400 pb-1">
              Our Services
            </span>
            <h2 className="text-3xl md:text-5xl font-display font-medium text-[#111827] tracking-tight leading-tight pt-2">
              How We Can Assist You
            </h2>
          </div>
          <div className="lg:col-span-7">
            <p className="text-[#475569] font-sans text-base md:text-lg leading-relaxed lg:pl-6 border-l-0 lg:border-l lg:border-slate-200">
              End-to-end guidance on statutory compliance, corporate taxation, and regulatory frameworks engineered to scale your enterprise seamlessly.
            </p>
          </div>
        </div>

        {/* Services Grid with image backgrounds and transparent overlays */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {CORE_SERVICES.map((svc) => {
            const IconComponent = svc.icon;

            return (
              <div 
                key={svc.id}
                id={`service-grid-card-${svc.id}`}
                className="group relative h-[420px] w-full overflow-hidden rounded-2xl border border-slate-200/70 shadow-sm hover:shadow-xl hover:border-[#7EE7C1]/50 transition-all duration-300 ease-in-out"
              >
                {/* Background Image with Zoom effect */}
                <div className="absolute inset-0 z-0 overflow-hidden">
                  <img 
                    src={svc.imageUrl} 
                    alt={svc.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-in-out group-hover:scale-108"
                  />
                  {/* Visual overlay gradient for rich contrast & background integration */}
                  <div className="absolute inset-0 bg-gradient-to-b from-slate-950/20 via-slate-900/40 to-slate-950/70 z-10" />
                </div>

                {/* Floating Transparent Details Card */}
                <div 
                  className="absolute bottom-4 left-4 right-4 z-20 bg-white/94 backdrop-blur-md rounded-xl p-5 md:p-6 border border-white/80 shadow-lg transition-transform duration-500 ease-in-out group-hover:-translate-y-1"
                >
                  {/* Category badging */}
                  <div className="flex items-center justify-between mb-3.5">
                    <span className={`text-[9px] font-bold px-2.5 py-0.5 rounded-full tracking-wider font-mono border ${svc.badgeStyle}`}>
                      {svc.badge}
                    </span>

                    <div className={`p-1.5 rounded-lg border ${svc.iconStyle}`}>
                      <IconComponent className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Title with slate navy color */}
                  <h3 className="text-base font-display font-bold text-[#011C34] leading-tight mb-2 group-hover:text-[#023C6C] transition-colors duration-200">
                    {svc.title}
                  </h3>

                  {/* Two-line precise valued description */}
                  <p className="text-xs text-[#475569] font-sans leading-relaxed line-clamp-2 mb-4">
                    {svc.description}
                  </p>

                  {/* Action row with Single Action: Read More */}
                  <div className="pt-3 border-t border-slate-100 flex items-center">
                    <a
                      href={`/services/${svc.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectService(svc.id);
                      }}
                      className="text-xs font-semibold text-[#023C6C] group-hover:text-[#7EE7C1] transition-colors flex items-center gap-1.5 cursor-pointer font-sans"
                    >
                      <span className="font-medium">Read More</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>


      </div>
    </section>
  );
}
