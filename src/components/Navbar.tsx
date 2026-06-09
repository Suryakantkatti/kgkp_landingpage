import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, Menu, X, ArrowUpRight, MessageSquare, PhoneCall } from 'lucide-react';

interface NavbarProps {
  onOpenBooking: () => void;
  onSelectServiceTab: (tabId: string) => void;
  onNavigateToSection: (sectionId: string) => void;
}

export default function Navbar({ onOpenBooking, onSelectServiceTab, onNavigateToSection }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 15) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const dropdownServices = [
    { label: 'GST Filing', id: 'gst-filing', cat: 'taxation' },
    { label: 'Income Tax', id: 'income-tax', cat: 'taxation' },
    { label: 'Audit Services', id: 'audit-services', cat: 'audit' },
    { label: 'ROC Compliance', id: 'roc-compliance', cat: 'compliance' },
    { label: 'Startup Registration', id: 'startup-registration', cat: 'compliance' },
    { label: 'Accounting & Bookkeeping', id: 'accounting-bookkeeping', cat: 'advisory' },
    { label: 'NGO Registration', id: 'ngo-registration', cat: 'compliance' },
    { label: 'Financial Advisory', id: 'financial-advisory', cat: 'advisory' }
  ];

  const handleDropdownItemClick = (id: string, cat: string) => {
    setDropdownOpen(false);
    onSelectServiceTab(id); // Delegate service selection directly to trigger modal
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#023C6C]/95 backdrop-blur-md shadow-lg py-3'
          : 'bg-[#023C6C] py-5 border-b border-white/5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
        
        {/* LOGO */}
        <div 
          onClick={() => onNavigateToSection('hero-section')}
          className="flex items-center gap-2.5 cursor-pointer flex-shrink-0"
        >
          <div className="h-10 w-10 rounded-xl bg-white flex items-center justify-center text-[#023C6C] font-display font-black text-lg shadow-sm border border-white/10">
            K
          </div>
          <div className="text-white font-display">
            <h1 className="text-lg font-extrabold tracking-tight leading-none">KGKP</h1>
            <span className="text-4xs font-mono tracking-widest text-emerald-300 block uppercase mt-0.5">
              Consultancy
            </span>
          </div>
        </div>

        {/* CENTER DECODED MENU */}
        <nav className="hidden lg:flex items-center gap-7">
          <a
            onClick={() => onNavigateToSection('hero-section')}
            className="text-white/80 hover:text-white text-xs font-bold tracking-wide transition-all uppercase cursor-pointer"
          >
            Home
          </a>

          <a
            onClick={() => onNavigateToSection('about-us')}
            className="text-white/80 hover:text-white text-xs font-bold tracking-wide transition-all uppercase cursor-pointer"
          >
            About
          </a>

          {/* DROPDOWN TRIGGER */}
          <div
            className="relative"
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <button
              id="nav-services-dropdown-trigger"
              onClick={() => onNavigateToSection('services-section')}
              className="text-white/80 hover:text-white text-xs font-bold tracking-wide transition-all uppercase flex items-center gap-1 cursor-pointer py-2"
            >
              Services
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-250 ${dropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {/* FLOATING BLOCK DROPDOWN */}
            <AnimatePresence>
              {dropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  transition={{ duration: 0.15 }}
                  id="dropdown-services-panel"
                  className="absolute top-full left-1/2 -translate-x-1/2 mt-1 w-72 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden py-3 z-50"
                >
                  <div className="px-4 py-2 border-b border-gray-50 mb-1">
                    <span className="text-[10px] font-bold text-[#023C6C] font-mono tracking-widest uppercase block">
                      Core CA Practices
                    </span>
                  </div>
                  <div className="space-y-0.5">
                    {dropdownServices.map((svc) => (
                      <button
                        key={svc.id}
                        id={`dropdown-item-${svc.id}`}
                        onClick={() => handleDropdownItemClick(svc.id, svc.cat)}
                        className="w-full text-left px-5 py-2.5 hover:bg-[#F2F5F8] text-[#023C6C] hover:text-gray-950 font-sans text-xs font-semibold tracking-wide transition-all flex items-center justify-between group"
                      >
                        <span>{svc.label}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-gray-300 group-hover:text-[#023C6C] transition-colors" />
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <a
            onClick={() => onNavigateToSection('blogs-section')}
            className="text-white/80 hover:text-white text-xs font-bold tracking-wide transition-all uppercase cursor-pointer"
          >
            Blogs
          </a>

          <a
            onClick={() => onNavigateToSection('contact-section')}
            className="text-white/80 hover:text-white text-xs font-bold tracking-wide transition-all uppercase cursor-pointer"
          >
            Contact Us
          </a>
        </nav>

        {/* RIGHT SIDE ACTIONS */}
        <div className="hidden md:flex items-center gap-4">
          <a
            id="nav-whatsapp-redirect"
            href="https://wa.me/916360646164?text=Hello%20KGKP%20Consultancy!%20I%20would%20like%20to%20inquire%20about%20your%20taxation%20and%20compliance%20services."
            target="_blank"
            rel="noopener noreferrer"
            className="h-10 w-10 text-emerald-300 hover:text-white hover:bg-white/10 rounded-xl flex items-center justify-center transition-all border border-white/5 cursor-pointer"
          >
            {/* Elegant SVG representation of WhatsApp */}
            <svg 
              className="w-5.5 h-5.5 fill-current" 
              viewBox="0 0 24 24"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-4.821 4.754a8.132 8.132 0 01-4.13-1.127l-.297-.175-3.078.807.822-3-.191-.304a8.126 8.126 0 01-1.245-4.251c0-4.481 3.645-8.126 8.126-8.126 2.17 0 4.21.845 5.746 2.38 1.536 1.535 2.381 3.576 2.381 5.746 0 4.482-3.645 8.126-8.127 8.126m6.307-15.555A10.368 10.368 0 0012.651 2c-5.734 0-10.399 4.665-10.399 10.4 0 1.832.479 3.621 1.39 5.216L2 22l4.493-1.178a10.354 10.354 0 004.958 1.259h.005c5.732 0 10.397-4.665 10.397-10.4 0-2.81-1.093-5.45-3.08-7.437z"/>
            </svg>
          </a>

          <button
            id="nav-btn-book-consultation"
            onClick={onOpenBooking}
            className="bg-white text-[#023C6C] hover:bg-slate-100 font-bold px-5 py-2.5 rounded-full text-[13px] tracking-wide uppercase shadow-lg hover:bg-opacity-90 transition-all cursor-pointer"
          >
            Book Consultation
          </button>
        </div>

        {/* MOBILE BURGER TRIGGER */}
        <button
          id="nav-mobile-burger-trigger"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 -mr-2 text-white/90 hover:text-white rounded-xl hover:bg-white/10 lg:hidden cursor-pointer"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

      </div>

      {/* MOBILE BOARD DRAWER */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            id="mobile-nav-panel"
            className="lg:hidden bg-[#023C6C] border-t border-white/5 overflow-hidden"
          >
            <div className="px-4 py-6 space-y-6">
              <div className="space-y-3">
                <a
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onNavigateToSection('hero-section');
                  }}
                  className="block text-white/90 hover:text-white font-display font-semibold text-sm cursor-pointer"
                >
                  Home
                </a>

                <a
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onNavigateToSection('about-us');
                  }}
                  className="block text-white/90 hover:text-white font-display font-semibold text-sm cursor-pointer"
                >
                  About
                </a>

                {/* Services inline block */}
                <div>
                  <span className="block text-white/50 text-[10px] font-mono tracking-widest uppercase mb-1.5">
                    Services
                  </span>
                  <div className="grid grid-cols-2 gap-2 mt-1">
                    {dropdownServices.map((svc) => (
                      <button
                        key={svc.id}
                        id={`mob-dropdown-item-${svc.id}`}
                        onClick={() => {
                          setMobileMenuOpen(false);
                          handleDropdownItemClick(svc.id, svc.cat);
                        }}
                        className="text-left py-1 text-white/70 hover:text-white font-sans text-xs font-medium"
                      >
                        {svc.label}
                      </button>
                    ))}
                  </div>
                </div>

                <a
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onNavigateToSection('blogs-section');
                  }}
                  className="block text-white/90 hover:text-white font-display font-semibold text-sm cursor-pointer pt-2"
                >
                  Blogs
                </a>

                <a
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onNavigateToSection('contact-section');
                  }}
                  className="block text-white/90 hover:text-white font-display font-semibold text-sm cursor-pointer"
                >
                  Contact Us
                </a>
              </div>

              {/* Action columns */}
              <div className="pt-6 border-t border-white/10 flex flex-col gap-3">
                <a
                  id="mobile-nav-whatsapp"
                  href="https://wa.me/916360646164?text=Hello%20KGKP%20Consultancy!%20I%20would%20like%20to%20inquire%20about%20your%20taxation%20and%20compliance%20services."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 group text-xs border border-emerald-500/25"
                >
                  <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-4.821 4.754a8.132 8.132 0 01-4.13-1.127l-.297-.175-3.078.807.822-3-.191-.304a8.126 8.126 0 01-1.245-4.251c0-4.481 3.645-8.126 8.126-8.126 2.17 0 4.21.845 5.746 2.38 1.536 1.535 2.381 3.576 2.381 5.746 0 4.482-3.645 8.126-8.127 8.126m6.307-15.555A10.368 10.368 0 0012.651 2c-5.734 0-10.399 4.665-10.399 10.4 0 1.832.479 3.621 1.39 5.216L2 22l4.493-1.178a10.354 10.354 0 004.958 1.259h.005c5.732 0 10.397-4.665 10.397-10.4 0-2.81-1.093-5.45-3.08-7.437z"/>
                  </svg>
                  <span>Chat on WhatsApp</span>
                </a>

                <button
                  id="mobile-nav-book"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenBooking();
                  }}
                  className="w-full bg-emerald-500 text-[#023C6C] font-bold py-3 px-4 rounded-xl text-center text-xs"
                >
                  Book Consultation
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </header>
  );
}
