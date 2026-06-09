import React, { useState } from 'react';
import { Mail, Phone, MapPin, Check, Lock, Sparkles, Send, ArrowRight } from 'lucide-react';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      // Clear after visual confirmation feedback
      setFormData({ name: '', email: '', phone: '', message: '' });
    }, 3000);
  };

  return (
    <section id="contact-section" className="bg-white py-24 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20 items-stretch">
          
          {/* LEFT COLUMN: Corporate Contact Touchpoints (5 columns) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-12">
            
            <div className="space-y-6">
              <div className="space-y-2">
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#023C6C] block">
                  CONTACT US
                </span>
                <div className="h-0.5 w-12 bg-[#023C6C]" />
              </div>
              <h2 className="text-3xl sm:text-4xl font-serif font-medium tracking-tight text-slate-900 leading-tight">
                Secure Professional Consultation
              </h2>
              <p className="text-slate-500 font-sans text-xs sm:text-sm md:text-base leading-relaxed font-light text-justify">
                Reach out to speak directly with our qualified Chartered Accountants, financial analysts, and corporate secretaries to map out a clear SLA roadmap for corporate tax compliance, audit routines, or company setup.
              </p>
            </div>

            {/* List of Touchpoints */}
            <div className="space-y-6">
              
              {/* Office Address */}
              <div className="flex gap-4 items-start">
                <div className="h-10 w-10 bg-slate-50 border border-slate-100 text-[#023C6C] rounded-xl flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">OFFICE ADDRESS</h4>
                  <p className="text-slate-800 font-sans text-sm font-medium mt-1 leading-relaxed">
                    #48, 1st Floor, Royal Corporate Plaza, Outer Ring Road, Bangalore - 560103, Karnataka, India.
                  </p>
                </div>
              </div>

              {/* Secure Email */}
              <div className="flex gap-4 items-start">
                <div className="h-10 w-10 bg-slate-50 border border-slate-100 text-[#023C6C] rounded-xl flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">SECURE E-MAIL</h4>
                  <a 
                    href="mailto:partner@kgkp.in"
                    className="block text-[#023C6C] font-semibold font-sans text-sm mt-1 hover:underline text-emerald-600"
                  >
                    partner@kgkp.in
                  </a>
                  <p className="text-slate-400 text-[11px] font-sans">For NDA and statutory documents routing</p>
                </div>
              </div>

              {/* Active Phone Number */}
              <div className="flex gap-4 items-start">
                <div className="h-10 w-10 bg-slate-50 border border-slate-100 text-[#023C6C] rounded-xl flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">ACTIVE HELPLINE</h4>
                  <a 
                    href="tel:+916360646164"
                    className="block text-slate-900 font-mono font-bold text-base mt-1 hover:text-[#023C6C] transition-colors"
                  >
                    +91 63606 46164
                  </a>
                  <p className="text-slate-400 text-[11px] font-sans">Headquarters Desk Desk (CA. Anil K.P.)</p>
                </div>
              </div>

              {/* WhatsApp direct business locator button */}
              <div className="pt-3">
                <a
                  href="https://wa.me/916360646164?text=Hello%20KGKP%20Consultancy!%20I%20am%20seeking%20regulatory%20assistance%20and%20would%20like%20to%20consult."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-mono font-bold text-emerald-600 bg-emerald-50 border border-emerald-100 hover:bg-emerald-100 px-4 py-2 rounded-lg transition-colors cursor-pointer"
                >
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>DIRECT WHATSAPP DESK LINE</span>
                </a>
              </div>

            </div>

            <div className="text-[10px] text-slate-400 font-mono flex items-center gap-1.5 border-t border-slate-100 pt-4">
              <Lock className="w-3.5 h-3.5 text-emerald-500" />
              <span>SLA GUARANTEED • SECURE INFORMATION ARCHIVAL</span>
            </div>

          </div>

          {/* RIGHT COLUMN: Lead Capture Container (7 columns) */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            
            <div className="bg-[#FAFBFD] rounded-3xl border border-slate-200/80 shadow-sm p-6 sm:p-10 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50 rounded-full blur-3xl pointer-events-none" />
              
              <div className="mb-8 space-y-2">
                <div className="inline-flex items-center gap-1.5 text-[10px] font-bold text-[#023C6C] bg-white border border-slate-150 px-3 py-1 rounded-full font-mono uppercase tracking-wide">
                  <Sparkles className="w-3 h-3 text-emerald-500" />
                  Response SLA: &lt; 4 Business Hours
                </div>
                <h3 className="text-xl font-serif font-semibold text-slate-950">
                  Intake Consultation request
                </h3>
                <p className="text-xs text-slate-400 font-sans">
                  Submit company details below. An expert will review your workspace requirements instantly.
                </p>
              </div>

              {submitted ? (
                <div className="py-12 text-center space-y-4 animate-fade-in">
                  <div className="h-16 w-16 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-500 mx-auto">
                    <Check className="w-8 h-8 animate-bounce" />
                  </div>
                  <h4 className="text-lg font-serif font-bold text-slate-900">Request Cached Successfully</h4>
                  <p className="text-xs sm:text-sm text-slate-500 max-w-sm mx-auto leading-normal">
                    We have received your statutory inquiry parameters. CA. Anil K.P. has been notified and will follow up with scheduling coordinates.
                  </p>
                  <button 
                    onClick={() => setSubmitted(false)}
                    className="text-xs font-mono font-bold text-[#023C6C] hover:underline uppercase tracking-wide"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    
                    {/* Your Name */}
                    <div className="space-y-1.5">
                      <label className="block text-[9px] font-bold font-mono uppercase text-slate-400 tracking-wider">
                        YOUR NAME / ADVISOR
                      </label>
                      <input 
                        type="text" 
                        required
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-slate-850 font-sans focus:outline-none focus:border-[#023C6C] transition-all"
                      />
                    </div>

                    {/* Corporate Email */}
                    <div className="space-y-1.5">
                      <label className="block text-[9px] font-bold font-mono uppercase text-slate-400 tracking-wider">
                        CORPORATE EMAIL
                      </label>
                      <input 
                        type="email" 
                        required
                        placeholder="name@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-slate-850 font-sans focus:outline-none focus:border-[#023C6C] transition-all"
                      />
                    </div>

                  </div>

                  {/* Phone Number */}
                  <div className="space-y-1.5">
                    <label className="block text-[9px] font-bold font-mono uppercase text-slate-400 tracking-wider">
                      PHONE NUMBER
                    </label>
                    <input 
                      type="tel" 
                      required
                      placeholder="e.g. +91 98765 43210"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-slate-850 font-sans focus:outline-none focus:border-[#023C6C] transition-all"
                    />
                  </div>

                  {/* Brief Message Details */}
                  <div className="space-y-1.5">
                    <label className="block text-[9px] font-bold font-mono uppercase text-slate-400 tracking-wider">
                      BRIEF MESSAGE DETAILS
                    </label>
                    <textarea 
                      rows={4}
                      required
                      placeholder="Please summarize your scope, entity type (LLP, Pvt Ltd), and timelines..."
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      className="w-full bg-white border border-slate-200 rounded-xl p-4 text-xs sm:text-sm text-slate-850 font-sans focus:outline-none focus:border-[#023C6C] transition-all resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full bg-[#22C55E] hover:bg-[#16a34a] text-white font-mono font-bold py-3.5 px-6 rounded-xl text-xs uppercase tracking-wider transition-all duration-200 shadow hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>SECURE SCHEDULE PREFERENCE</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>

                </form>
              )}

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
