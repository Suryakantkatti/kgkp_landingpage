import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  PhoneCall, Mail, MapPin, Sparkles, CheckCircle, 
  Clock, Calendar, AlertCircle, Phone, FileBox, ChevronRight, X 
} from 'lucide-react';

interface ContactAndBookingProps {
  preselectedService: string;
  onClearPreselected: () => void;
  isOpenAsModal: boolean;
  onCloseModal?: () => void;
}

export default function ContactAndBooking({ 
  preselectedService, 
  onClearPreselected, 
  isOpenAsModal, 
  onCloseModal 
}: ContactAndBookingProps) {
  
  // Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [turnover, setTurnover] = useState('₹20L – ₹1 Cr');
  const [serviceType, setServiceType] = useState('GST Filing & Reconciliation');
  const [preferredDate, setPreferredDate] = useState('2026-05-28');
  const [preferredTime, setPreferredTime] = useState('11:00 AM');
  const [message, setMessage] = useState('');

  // Status simulation
  const [errorText, setErrorText] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [ticketNumber, setTicketNumber] = useState('');

  // Handle preselected service update from outward click
  useEffect(() => {
    if (preselectedService) {
      setServiceType(preselectedService);
    }
  }, [preselectedService]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorText('');

    // Validations
    if (!name || !email || !phone || !companyName) {
      setErrorText('Please supply your contact details (Name, Email, Phone, and Company) to schedule.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setErrorText('Please supply a valid business email address.');
      return;
    }

    // Success simulation
    const randTicket = 'KGKP/' + Math.floor(1000 + Math.random() * 9000);
    setTicketNumber(randTicket);
    setIsSubmitted(true);

    // Save lead list into localstorage for persistent demonstration
    const currentLeads = JSON.parse(localStorage.getItem('kgkp_leads') || '[]');
    const newLead = {
      ticket: randTicket,
      name,
      email,
      phone,
      companyName,
      turnover,
      serviceType,
      preferredDate,
      preferredTime,
      message,
      timestamp: new Date().toISOString()
    };
    currentLeads.push(newLead);
    localStorage.setItem('kgkp_leads', JSON.stringify(currentLeads));
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setPhone('');
    setCompanyName('');
    setMessage('');
    setIsSubmitted(false);
    setErrorText('');
    onClearPreselected();
    if (onCloseModal) {
      onCloseModal();
    }
  };

  const formElement = (
    <div className="bg-white rounded-3xl p-6 md:p-8 border border-gray-100 shadow-sm relative">
      {isOpenAsModal && (
        <button
          type="button"
          id="booking-modal-card-close"
          onClick={handleReset}
          className="absolute top-5 right-5 text-gray-400 hover:text-gray-700 bg-gray-50 hover:bg-gray-100 p-2 rounded-full transition-colors cursor-pointer z-10"
          aria-label="Close form"
        >
          <X className="w-5 h-5" />
        </button>
      )}
      <h3 className="text-xl md:text-2xl font-display font-bold text-gray-950 mb-1 tracking-tight">
        Brief our Corporate Team
      </h3>
      <p className="text-xs text-gray-500 mb-6 font-sans">
        Fill out this safe assessment brief. Our active Chartered Accountants audit files before confirming scheduled sessions.
      </p>

      {errorText && (
        <div id="booking-error-panel" className="bg-rose-50 border border-rose-100 rounded-2xl p-4 flex gap-3 text-rose-800 text-xs mb-6 items-start">
          <AlertCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
          <span>{errorText}</span>
        </div>
      )}

      <form id="consultation-form" onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-3xs font-bold text-gray-400 font-mono uppercase tracking-wider mb-1.5Packed">
              Full Name
            </label>
            <input
              id="booking-name"
              type="text"
              required
              placeholder="e.g. Suryakant Katti"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-150 text-sm focus:ring-1 focus:ring-[#023C6C] focus:border-[#023C6C] outline-none transition-all placeholder-gray-300"
            />
          </div>
          <div>
            <label className="block text-3xs font-bold text-gray-400 font-mono uppercase tracking-wider mb-1.5">
              Business Email
            </label>
            <input
              id="booking-email"
              type="email"
              required
              placeholder="e.g. founder@company.in"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-150 text-sm focus:ring-1 focus:ring-[#023C6C] focus:border-[#023C6C] outline-none transition-all placeholder-gray-300"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-3xs font-bold text-gray-400 font-mono uppercase tracking-wider mb-1.5">
              Contact Number
            </label>
            <input
              id="booking-phone"
              type="tel"
              required
              placeholder="e.g. +91 99999 99999"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-150 text-sm focus:ring-1 focus:ring-[#023C6C] focus:border-[#023C6C] outline-none transition-all placeholder-gray-300"
            />
          </div>
          <div>
            <label className="block text-3xs font-bold text-gray-400 font-mono uppercase tracking-wider mb-1.5">
              Company Name
            </label>
            <input
              id="booking-company"
              type="text"
              required
              placeholder="e.g. Acme Tech Solutions LLC"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-150 text-sm focus:ring-1 focus:ring-[#023C6C] focus:border-[#023C6C] outline-none transition-all placeholder-gray-300"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-3xs font-bold text-gray-400 font-mono uppercase tracking-wider mb-1.5">
              Annual Turnover Range
            </label>
            <select
              id="booking-turnover"
              value={turnover}
              onChange={(e) => setTurnover(e.target.value)}
              className="w-full px-4 text-gray-700 py-3 rounded-xl border border-gray-150 text-sm focus:ring-1 focus:ring-[#023C6C] focus:border-[#023C6C] outline-none transition-all bg-white"
            >
              <option>Under ₹20L</option>
              <option>₹20L – ₹1 Cr</option>
              <option>₹1 Cr – ₹5 Cr</option>
              <option>Above ₹5 Cr</option>
            </select>
          </div>
          <div>
            <label className="block text-3xs font-bold text-gray-400 font-mono uppercase tracking-wider mb-1.5">
              Scope of Service Needed
            </label>
            <select
              id="booking-service"
              value={serviceType}
              onChange={(e) => setServiceType(e.target.value)}
              className="w-full px-4 text-gray-700 py-3 rounded-xl border border-gray-150 text-sm focus:ring-1 focus:ring-[#023C6C] focus:border-[#023C6C] outline-none transition-all bg-white"
            >
              {[
                'GST Filing & Reconciliation',
                'Income Tax Planning & Filing',
                'Statutory & Tax Audit',
                'ROC Compliance & Filing',
                'Startup & Entity Registration',
                'Accounting & Virtual CFO',
                'NGO Registration & Sec 8',
                'Corporate Financial Advisory',
                'Audit Check & Compliance Scan'
              ].map((svc) => (
                <option key={svc}>{svc}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-3xs font-bold text-gray-400 font-mono uppercase tracking-wider mb-1.5">
              Preferred Date
            </label>
            <input
              id="booking-date"
              type="date"
              required
              value={preferredDate}
              onChange={(e) => setPreferredDate(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-150 text-sm focus:ring-1 focus:ring-[#023C6C] focus:border-[#023C6C] outline-none transition-all text-gray-700"
            />
          </div>
          <div>
            <label className="block text-3xs font-bold text-gray-400 font-mono uppercase tracking-wider mb-1.5">
              Preferred Consultation Time
            </label>
            <select
              id="booking-time"
              value={preferredTime}
              onChange={(e) => setPreferredTime(e.target.value)}
              className="w-full px-4 py-3 text-gray-700 rounded-xl border border-gray-150 text-sm focus:ring-1 focus:ring-[#023C6C] focus:border-[#023C6C] outline-none transition-all bg-white"
            >
              <option>10:00 AM</option>
              <option>11:00 AM</option>
              <option>02:00 PM</option>
              <option>04:00 PM</option>
              <option>05:30 PM</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-3xs font-bold text-gray-400 font-mono uppercase tracking-wider mb-1.5">
            Brief Case Notes (Optional)
          </label>
          <textarea
            id="booking-message"
            rows={3}
            placeholder="Introduce tax thresholds or specific statutory queries..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-gray-150 text-sm focus:ring-1 focus:ring-[#023C6C] focus:border-[#023C6C] outline-none transition-all placeholder-gray-300 resize-none"
          />
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          {isOpenAsModal && (
            <button
              id="btn-cancel-consultation"
              type="button"
              onClick={handleReset}
              className="flex-1 order-2 sm:order-1 bg-gray-150 hover:bg-gray-200 text-gray-700 font-bold py-4 px-6 rounded-full text-center text-xs transition-all cursor-pointer uppercase tracking-wider font-sans"
            >
              Cancel & Skip
            </button>
          )}
          <button
            id="btn-submit-consultation"
            type="submit"
            className={`flex-1 order-1 sm:order-2 bg-[#023C6C] hover:bg-[#023C6C]/95 text-white font-bold py-4 px-8 rounded-full text-center text-xs transition-colors cursor-pointer shadow-md uppercase tracking-wider hover:scale-[1.01]`}
          >
            Secure Consultation Slot
          </button>
        </div>
      </form>
    </div>
  );

  const successElement = (
    <div id="booking-success-wrapper" className="bg-white rounded-3xl p-8 border border-emerald-100 text-center shadow-xl space-y-6">
      <div className="mx-auto h-16 w-16 bg-emerald-50 text-emerald-500 rounded-2xl flex items-center justify-center">
        <CheckCircle className="w-10 h-10" />
      </div>

      <div className="space-y-2">
        <span className="text-3xs font-bold text-emerald-600 bg-emerald-100/50 border border-emerald-200 px-3 py-1 rounded-full uppercase tracking-wider font-mono">
          Ticket Active: {ticketNumber}
        </span>
        <h3 className="text-2xl font-display font-bold text-gray-950">
          Slot Pre-Allocated Successfully!
        </h3>
        <p className="text-sm text-gray-500 font-sans max-w-md mx-auto leading-relaxed">
          Hello <span className="font-bold text-gray-900">{name}</span>. Our active Chartered Accountant has blocked a physical video brief for <span className="font-bold text-[#023C6C]">{serviceType}</span> on <span className="font-bold text-gray-950">{preferredDate}</span> at <span className="font-bold text-gray-950">{preferredTime}</span>.
        </p>
      </div>

      <div className="bg-[#F2F5F8] rounded-2xl p-5 text-left border border-gray-100 max-w-lg mx-auto space-y-3 font-sans text-xs text-gray-600">
        <div className="flex justify-between border-b border-gray-200/50 pb-2">
          <span className="text-gray-405 font-medium">Company Name:</span>
          <span className="font-bold text-gray-900">{companyName}</span>
        </div>
        <div className="flex justify-between border-b border-gray-200/50 pb-2">
          <span className="text-gray-405 font-medium">Declared Turnover:</span>
          <span className="font-bold text-gray-900">{turnover}</span>
        </div>
        <div className="flex justify-between pb-1">
          <span className="text-gray-405 font-medium">Assigned Lead CA:</span>
          <span className="font-bold text-emerald-600">CA. Anil K.P. (Managing Partner)</span>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto">
        <a
          id="btn-whatsapp-success-sync"
          href={`https://wa.me/916360646164?text=Hello%20KGKP!%20I%20have%20successfully%20sent%20a%20compliance%20brief.%20Ticket:%20${ticketNumber}.%20Please%20assign%20CA.%20Anil%20K.P.%20for%20our%20appointment%2520on%2520${preferredDate}%2520at%2520${preferredTime}.`}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-emerald-500 hover:bg-emerald-400 text-[#023C6C] font-bold py-3.5 px-6 rounded-full flex items-center justify-center gap-2 transition-all text-xs cursor-pointer shadow-md hover:scale-[1.01]"
        >
          <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-4.821 4.754a8.132 8.132 0 01-4.13-1.127l-.297-.175-3.078.807.822-3-.191-.304a8.126 8.126 0 01-1.245-4.251c0-4.481 3.645-8.126 8.126-8.126 2.17 0 4.21.845 5.746 2.38 1.536 1.535 2.381 3.576 2.381 5.746 0 4.482-3.645 8.126-8.127 8.126m6.307-15.555A10.368 10.368 0 0012.651 2c-5.734 0-10.399 4.665-10.399 10.4 0 1.832.479 3.621 1.39 5.216L2 22l4.493-1.178a10.354 10.354 0 004.958 1.259h.005c5.732 0 10.397-4.665 10.397-10.4 0-2.81-1.093-5.45-3.08-7.437z"/>
          </svg>
          <span>Confirm on WhatsApp</span>
        </a>
        <button
          id="btn-dismiss-success-overlay"
          onClick={handleReset}
          className="bg-gray-100 hover:bg-gray-200 text-gray-600 font-bold py-3.5 px-6 rounded-full transition-all text-xs cursor-pointer hover:scale-[1.01]"
        >
          Close Panel
        </button>
      </div>
    </div>
  );

  // Render Modal variant
  if (isOpenAsModal) {
    return (
      <div 
        id="booking-modal-backdrop" 
        onClick={onCloseModal}
        className="fixed inset-0 bg-gray-950/60 backdrop-blur-xs z-50 flex items-center justify-center p-4 overflow-y-auto cursor-pointer"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-xl translate-y-0 shadow-2xl cursor-default"
        >
          {/* Close button outer */}
          <button
            id="booking-modal-outer-close"
            onClick={onCloseModal}
            className="absolute -top-12 right-0 bg-white/10 hover:bg-white/20 text-white rounded-full p-2 cursor-pointer transition-colors"
          >
            <XCloseIcon />
          </button>

          {isSubmitted ? successElement : formElement}
        </motion.div>
      </div>
    );
  }

  // Render Inline Segment variant
  return (
    <section id="contact" className="py-24 bg-[#F2F5F8] border-b border-gray-100 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Information Side Panel */}
          <div className="lg:col-span-5 space-y-8 lg:sticky lg:top-28">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#023C6C]/10 text-[#023C6C] text-xs font-semibold uppercase tracking-wider mb-3 animate-pulse">
                <Sparkles className="w-3.5 h-3.5" />
                Live Hub
              </div>
              <h2 className="text-3.5xl md:text-5xl font-display font-medium text-gray-950 tracking-tight leading-tight">
                Establish <span className="italic font-normal text-[#023C6C]">touch today.</span>
              </h2>
              <p className="text-gray-500 mt-4 leading-relaxed font-sans text-sm">
                Prefer immediate correspondence? Call our consulting hotlines directly or drop by our active regional firm chambers.
              </p>
            </div>

            <div className="space-y-5">
              {[
                {
                  icon: <PhoneCall className="w-5 h-5 text-[#023C6C]" />,
                  title: 'Direct Advisory Hotline',
                  detail: '+91 63606 46164',
                  actionText: 'Call Now',
                  link: 'tel:+916360646164'
                },
                {
                  icon: <Mail className="w-5 h-5 text-[#023C6C]" />,
                  title: 'Secure Business Desk',
                  detail: 'kgkpconsultancy@gmail.com',
                  actionText: 'Draft Email',
                  link: 'mailto:kgkpconsultancy@gmail.com'
                },
                {
                  icon: <MapPin className="w-5 h-5 text-[#023C6C]" />,
                  title: 'Registered Headquarters Base',
                  detail: '#2073-B, Devapriya Palace, 4th Cross road, Judicial Layout, Yelahanka, Bangalore North-560064',
                  actionText: 'View Location',
                  link: 'https://maps.google.com/?q=%232073-B%2C+Devapriya+Palace%2C+4th+Cross+road%2C+Judicial+Layout%2C+Yelahanka%2C+Bangalore+North-560064'
                }
              ].map((coord, index) => (
                <div 
                  key={index} 
                  id={`card-coordinate-${index}`}
                  className="flex gap-4 p-4 rounded-2xl bg-white border border-gray-100 shadow-3xs"
                >
                  <div className="h-10 w-10 rounded-xl bg-[#023C6C]/5 flex items-center justify-center shrink-0">
                    {coord.icon}
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-xs font-bold text-gray-400 font-mono uppercase tracking-wider">
                      {coord.title}
                    </h4>
                    <p className="text-xs md:text-sm font-sans font-semibold text-gray-900 leading-snug">
                      {coord.detail}
                    </p>
                    <a
                      id={`link-coordinate-${index}`}
                      href={coord.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-[#023C6C] pt-1 group hover:underline"
                    >
                      {coord.actionText}
                      <ChevronRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form Block Side */}
          <div className="lg:col-span-7">
            {isSubmitted ? successElement : formElement}
          </div>

        </div>
      </div>
    </section>
  );
}

// Minimal icons local helper to keep module clean
function XCloseIcon() {
  return (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}
