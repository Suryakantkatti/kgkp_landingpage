import React from 'react';
import { Award, Mail, Phone, Calendar, ArrowUpRight } from 'lucide-react';

interface FooterProps {
  onNavigateToSection: (sectionId: string) => void;
  onOpenBooking: () => void;
}

export default function Footer({ onNavigateToSection, onOpenBooking }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="footer-section" className="bg-[#011C34] text-white pt-20 pb-8 px-4 md:px-8 border-t border-white/5 relative overflow-hidden">
      {/* Absolute visual ambient shadow */}
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10 relative z-10">
        
        {/* Brand identity column */}
        <div className="lg:col-span-4 space-y-6">
          <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => onNavigateToSection('hero-section')}>
            <div className="h-10 w-10 rounded-xl bg-white flex items-center justify-center text-[#023C6C] font-display font-black text-lg">
              K
            </div>
            <div className="font-display">
              <h2 className="text-lg font-extrabold tracking-tight leading-none">KGKP</h2>
              <span className="text-4xs font-mono tracking-widest text-[#00FFFF] block uppercase mt-0.5">
                Consultancy
              </span>
            </div>
          </div>
          <p className="text-xs text-blue-200 leading-relaxed font-sans max-w-sm">
            Providing premium accounting, statutory statutory audits, and strategic taxation structures. Engineered for founders, startups, and high-growth companies under ICAI practice regulations.
          </p>
          <div className="flex gap-4">
            {/* Minimal social vectors */}
            {['linkedin', 'twitter', 'youtube'].map((soc) => (
              <a
                key={soc}
                id={`footer-social-${soc}`}
                href={`https://${soc}.com`}
                target="_blank"
                rel="noopener noreferrer"
                className="h-8 w-8 rounded-lg bg-white/5 hover:bg-white/10 text-blue-200 hover:text-white flex items-center justify-center transition-colors text-xs font-mono capitalize"
              >
                {soc[0]}
              </a>
            ))}
          </div>
        </div>

        {/* Practice Areas column */}
        <div className="lg:col-span-3 space-y-4">
          <h3 className="text-xs font-bold text-[#00FFFF] font-mono tracking-widest uppercase">
            Practice Areas
          </h3>
          <ul className="space-y-2.5 text-xs text-blue-150 font-sans">
            {[
              { label: 'GST Compliance', sec: 'services' },
              { label: 'Corporate ITR & Planning', sec: 'services' },
              { label: 'Statutory Audits', sec: 'services' },
              { label: 'ROC Secretariat', sec: 'services' },
              { label: 'Startup Incorporation', sec: 'services' },
              { label: 'Unified Bookkeeping', sec: 'services' }
            ].map((link, idx) => (
              <li key={idx}>
                <a
                  onClick={() => onNavigateToSection(link.sec)}
                  className="hover:text-white cursor-pointer transition-colors block"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Navigation column */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-xs font-bold text-[#00FFFF] font-mono tracking-widest uppercase">
            Corporate Links
          </h3>
          <ul className="space-y-2.5 text-xs text-blue-150 font-sans">
            {[
              { label: 'About Us', sec: 'about-us' },
              { label: 'Industries We Serve', sec: 'industries' },
              { label: 'Pricing Modeler', sec: 'estimator' },
              { label: 'Due Date Calendar', sec: 'insights' }
            ].map((link, idx) => (
              <li key={idx}>
                <a
                  onClick={() => onNavigateToSection(link.sec)}
                  className="hover:text-white cursor-pointer transition-colors block"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact info column */}
        <div className="lg:col-span-3 space-y-4">
          <h3 className="text-xs font-bold text-[#00FFFF] font-mono tracking-widest uppercase">
            Brief Our Office
          </h3>
          <ul className="space-y-3.5 text-xs text-blue-150 font-sans">
            <li className="flex gap-2.5 items-start">
              <Mail className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <a href="mailto:kgkpconsultancy@gmail.com" className="hover:text-white transition-colors">kgkpconsultancy@gmail.com</a>
            </li>
            <li className="flex gap-2.5 items-start">
              <Phone className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <a href="tel:+916360646164" className="hover:text-white transition-colors">+91 63606 46164</a>
            </li>
            <li>
              <button
                id="footer-btn-book-advisory"
                onClick={onOpenBooking}
                className="w-full mt-2 bg-white hover:bg-slate-150 text-[#011C34] font-bold py-3.5 px-5 rounded-full flex items-center justify-center gap-1.5 transition-all duration-300 cursor-pointer text-[11px] uppercase tracking-wider shadow-lg hover:scale-[1.01]"
              >
                <span>Book Instant Advisory Session</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </li>
          </ul>
        </div>

      </div>

      {/* Disclaimers & Copyright section */}
      <div className="max-w-7xl mx-auto pt-8 flex flex-col lg:flex-row items-center justify-between gap-6 relative z-10 text-[10px] text-blue-300 font-sans">
        <div className="space-y-2 max-w-4xl text-center lg:text-left leading-relaxed">
          <p>
            © {currentYear} KGKP Consultancy. All Rights Reserved. Designed for premium corporate financial representation.
          </p>
          <p className="text-blue-400/80">
            <span className="font-bold text-[#00FFFF] uppercase font-mono text-[9px] tracking-wide block mb-1">
              Statutory ICAI Legal Regulation Disclaimer Notice:
            </span>
            KGKP Consultancy is a registered partnership firm of Chartered Accountants. Any tax computations, compliance schedules, estimated retainers, or sectoral enablers detailed on this web interface serve purely as executive informational guidelines. They do not constitute formal audited statements, legal opinions, or statutory certifications subject to liability codes under the Chartered Accountants Act, 1949. All engagements are finalized following physical folder audits and written client-attested briefs.
          </p>
        </div>

        <div className="flex gap-6 shrink-0 font-mono tracking-wider text-[9px] uppercase">
          <a href="#" className="hover:text-white">Privacy Policy</a>
          <span className="text-white/10">|</span>
          <a href="#" className="hover:text-white">Terms of Practice</a>
        </div>
      </div>
    </footer>
  );
}
