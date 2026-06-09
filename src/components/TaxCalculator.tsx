import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calculator, CheckCircle, ArrowRight, ShieldCheck, CircleHelp } from 'lucide-react';

interface CalculatorProps {
  onSelectService: (serviceName: string) => void;
  openBookingWithService: (serviceName: string) => void;
}

export default function TaxCalculator({ onSelectService, openBookingWithService }: CalculatorProps) {
  const [entityType, setEntityType] = useState<'pvt-ltd' | 'llp' | 'prop' | 'ngo'>('pvt-ltd');
  const [turnover, setTurnover] = useState<string>('mid'); // 'low', 'mid', 'high', 'enterprise'
  const [invoiceVolume, setInvoiceVolume] = useState<number>(100);
  const [needBookkeeping, setNeedBookkeeping] = useState(true);
  const [needGst, setNeedGst] = useState(true);
  const [needTds, setNeedTds] = useState(true);
  const [needRoc, setNeedRoc] = useState(true);
  const [needAudit, setNeedAudit] = useState(false);

  // Helper calculation logic
  const calculateEstimate = () => {
    let base = 0;
    
    // Entity baseline
    if (entityType === 'pvt-ltd') base += 2500;
    else if (entityType === 'llp') base += 1800;
    else if (entityType === 'ngo') base += 2000;
    else base += 1000;

    // Turnover scaling
    let turnoverMultiplier = 1.0;
    if (turnover === 'low') turnoverMultiplier = 0.8;
    else if (turnover === 'mid') turnoverMultiplier = 1.2;
    else if (turnover === 'high') turnoverMultiplier = 2.0;
    else turnoverMultiplier = 3.5;

    base = base * turnoverMultiplier;

    // Direct services adding
    let servicesCost = 0;
    if (needBookkeeping) {
      // Scales with invoices volume
      const baseAccounting = 2000;
      const scaleCost = Math.min(invoiceVolume * 15, 12000); // capped at 12k
      servicesCost += baseAccounting + scaleCost;
    }
    if (needGst) servicesCost += 1500;
    if (needTds) servicesCost += 1000;
    if (needRoc) servicesCost += 1200;
    if (needAudit) {
      // Audit only triggered for higher turnovers or mandatory Pvt Ltd
      servicesCost += turnover === 'low' ? 2500 : turnover === 'mid' ? 4000 : turnover === 'high' ? 8000 : 15000;
    }

    const totalMonthly = Math.round((base + servicesCost) / 10) * 10;
    const yearAuditSum = needAudit ? (turnover === 'low' ? 30000 : turnover === 'mid' ? 50000 : turnover === 'high' ? 100000 : 200000) : 0;

    return {
      monthlyRetainer: totalMonthly,
      gstExcluded: Math.round(totalMonthly * 0.18),
      totalWithGst: Math.round(totalMonthly * 1.18),
      yearlyOneTimeAudit: yearAuditSum
    };
  };

  const estimate = calculateEstimate();

  const handleApplyPackage = () => {
    let selectedText = `${entityType.toUpperCase()} | Turnover: ${turnover.toUpperCase()} | Invoices/Mo: ${invoiceVolume} | Services: `;
    const activeSvc: string[] = [];
    if (needBookkeeping) activeSvc.push('Bookkeeping');
    if (needGst) activeSvc.push('GST');
    if (needTds) activeSvc.push('TDS');
    if (needRoc) activeSvc.push('ROC');
    if (needAudit) activeSvc.push('Statutory Audit');
    selectedText += activeSvc.join(', ');
    
    openBookingWithService(selectedText);
  };

  return (
    <section id="estimator" className="py-24 bg-[#ECEFF3] px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#023C6C]/10 text-[#023C6C] text-xs font-semibold tracking-wider uppercase mb-3">
            <Calculator className="w-3.5 h-3.5" />
            Pricing Modeler
          </div>
          <h2 className="text-3.5xl md:text-5xl font-display font-medium text-gray-950 tracking-tight mb-4">
            Model your <span className="italic font-normal text-[#023C6C]">compliance & CFO retainer.</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto font-sans leading-relaxed">
            Configure your company profile and select the custom modules you need. Receive a real-time advisory quote instantly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Controls Box */}
          <div className="bg-white/95 backdrop-blur-md rounded-3xl p-6 md:p-8 shadow-sm border border-white/50 lg:col-span-7 space-y-8">
            {/* Step 1: Business Profile */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 tracking-wide uppercase mb-4">
                1. Select Entity Structure
              </label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {[
                  { id: 'pvt-ltd', label: 'Pvt Ltd Company', desc: 'MCA Governed' },
                  { id: 'llp', label: 'LLP', desc: 'Partnership structure' },
                  { id: 'prop', label: 'Proprietorship', desc: 'Single Member' },
                  { id: 'ngo', label: 'Section 8 / NGO', desc: 'Social Impact' }
                ].map((entity) => (
                  <button
                    key={entity.id}
                    id={`btn-entity-${entity.id}`}
                    onClick={() => setEntityType(entity.id as any)}
                    className={`p-3.5 h-full rounded-2xl border text-left transition-all relative overflow-hidden ${
                      entityType === entity.id
                        ? 'border-[#023C6C] bg-[#023C6C]/5 ring-1 ring-[#023C6C]'
                        : 'border-gray-200 bg-white hover:border-gray-300'
                    }`}
                  >
                    <span className="block text-sm font-bold text-gray-900 leading-tight">
                      {entity.label}
                    </span>
                    <span className="block text-3xs text-gray-400 mt-1 uppercase tracking-wider font-mono">
                      {entity.desc}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Estimated Annual Turnover */}
            <div>
              <div className="flex justify-between items-center mb-4">
                <label className="block text-sm font-semibold text-gray-900 tracking-wide uppercase">
                  2. Annual Turnover Range
                </label>
                <div className="group relative">
                  <CircleHelp className="w-4 h-4 text-gray-400 hover:text-gray-600 cursor-pointer" />
                  <div className="absolute right-0 bottom-full mb-2 w-56 p-2 bg-gray-950 text-white rounded-lg text-2xs font-sans scale-0 group-hover:scale-100 transition-all origin-bottom-right shadow-md leading-normal">
                    Turnover range helps define audit applicability thresholds (e.g., GST audit, corporate tax slab, statutory thresholds).
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {[
                  { id: 'low', label: 'Under ₹20L', desc: 'Micro Scale' },
                  { id: 'mid', label: '₹20L – ₹1 Cr', desc: 'GST Threshold' },
                  { id: 'high', label: '₹1 Cr – ₹5 Cr', desc: 'Audit Eligible' },
                  { id: 'enterprise', label: 'Above ₹5 Cr', desc: 'Enterprise' }
                ].map((tier) => (
                  <button
                    key={tier.id}
                    id={`btn-turnover-${tier.id}`}
                    onClick={() => {
                      setTurnover(tier.id);
                      if (tier.id === 'high' || tier.id === 'enterprise') {
                        setNeedAudit(true);
                      }
                    }}
                    className={`p-3.5 text-left rounded-2xl border transition-all ${
                      turnover === tier.id
                        ? 'border-[#023C6C] bg-[#023C6C]/5 ring-1 ring-[#023C6C]'
                        : 'border-gray-200 bg-white hover:border-gray-300'
                    }`}
                  >
                    <span className="block text-sm font-bold text-gray-900">
                      {tier.label}
                    </span>
                    <span className="block text-3xs text-gray-400 mt-0.5 font-mono uppercase">
                      {tier.desc}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Transaction Volumes */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-sm font-semibold text-gray-900 tracking-wide uppercase">
                  3. Invoices & Receipts Volume / Month
                </label>
                <span className="font-mono text-sm font-bold text-[#023C6C] bg-[#023C6C]/10 px-2.5 py-0.5 rounded-md">
                  {invoiceVolume} invoices
                </span>
              </div>
              <input
                id="invoice-range"
                type="range"
                min="5"
                max="500"
                step="5"
                value={invoiceVolume}
                onChange={(e) => setInvoiceVolume(Number(e.target.value))}
                className="w-full accent-[#023C6C] h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-3xs text-gray-400 font-mono mt-1.5">
                <span>5 INVOICES/MO</span>
                <span>LOW VOLUME</span>
                <span>250 INVOICES</span>
                <span>HIGH VOLUME (500 MAX)</span>
              </div>
            </div>

            {/* Step 4: Custom Modules Select */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 tracking-wide uppercase mb-4">
                4. Select Required Advisory Modules
              </label>
              <div className="space-y-3">
                {[
                  {
                    id: 'bookkeeping',
                    title: 'Bookkeeping & Real-time Ledger Posting',
                    desc: 'Expert accounting on QuickBooks/Zoho, Monthly MIS report drafting.',
                    checked: needBookkeeping,
                    onChange: () => setNeedBookkeeping(!needBookkeeping)
                  },
                  {
                    id: 'gst',
                    title: 'GST Return Filings & Input Credit Optimization',
                    desc: 'Preparation of GSTR-1, GSTR-3B filings, and thorough ITC reconciliation.',
                    checked: needGst,
                    onChange: () => setNeedGst(!needGst)
                  },
                  {
                    id: 'tds',
                    title: 'TDS Quarterly Filing & Tax Compliances',
                    desc: 'Form 24Q, 26Q return computations and issuing Form 16 certificates.',
                    checked: needTds,
                    onChange: () => setNeedTds(!needTds)
                  },
                  {
                    id: 'roc',
                    title: 'ROC Annual Corporate Filings & Minutes Book',
                    desc: 'Filing statutory Forms AOC-4 & MGT-7 and writing regular board books.',
                    checked: needRoc,
                    onChange: () => setNeedRoc(!needRoc)
                  },
                  {
                    id: 'audit',
                    title: 'Statutory & Tax Audit (Includes Verification Certificate)',
                    desc: 'Independent statutory financial audit. Advised for Private Ltd / high turnover.',
                    checked: needAudit,
                    onChange: () => setNeedAudit(!needAudit)
                  }
                ].map((module) => (
                  <div
                    key={module.id}
                    id={`checkbox-wrapper-${module.id}`}
                    onClick={module.onChange}
                    className={`flex items-start gap-4 p-4 rounded-2xl border transition-all cursor-pointer ${
                      module.checked ? 'border-gray-400 bg-white shadow-xs' : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <input
                      id={`check-${module.id}`}
                      type="checkbox"
                      checked={module.checked}
                      onChange={(e) => {
                        e.stopPropagation();
                        module.onChange();
                      }}
                      className="mt-1 accent-[#023C6C] h-4.5 w-4.5 rounded border-gray-300 focus:ring-[#023C6C]"
                    />
                    <div>
                      <h4 className="text-sm font-bold text-gray-900 leading-tight">
                        {module.title}
                      </h4>
                      <p className="text-xs text-gray-500 mt-1 leading-normal">
                        {module.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Results Block */}
          <div className="lg:col-span-5 sticky top-28">
            <div className="bg-[#023C6C] text-white rounded-3xl p-8 shadow-xl relative overflow-hidden">
              {/* Abs decorative gradient flare */}
              <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none" />

              <h3 className="text-xl font-display font-bold mb-4 tracking-tight border-b border-white/10 pb-4">
                Retainer Calculations
              </h3>

              <div className="space-y-6 my-6">
                <div>
                  <span className="text-xs text-blue-200 font-mono tracking-wide uppercase block mb-1">
                    ESTIMATED MONTHLY RETAINER
                  </span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl md:text-5xl font-display font-extrabold tracking-tight">
                      ₹{estimate.monthlyRetainer.toLocaleString('en-IN')}
                    </span>
                    <span className="text-sm text-blue-200 font-medium">/month</span>
                  </div>
                  <p className="text-2xs text-blue-200 font-sans mt-2">
                    *Excludes GST (18%) which forms ₹{estimate.gstExcluded.toLocaleString('en-IN')}/mo. Inclusive total: ₹{estimate.totalWithGst.toLocaleString('en-IN')}/mo.
                  </p>
                </div>

                {needAudit && (
                  <div className="bg-white/10 rounded-2xl p-4 border border-white/10">
                    <span className="text-3xs text-blue-100 font-mono tracking-widest uppercase block">
                      YEARLY STATUTORY SERVICES
                    </span>
                    <div className="text-lg font-bold font-display mt-0.5">
                      ₹{estimate.yearlyOneTimeAudit.toLocaleString('en-IN')}{' '}
                      <span className="text-xs font-normal text-blue-200">Statutory Audit Fee</span>
                    </div>
                    <p className="text-3xs text-blue-200 mt-1 font-sans">
                      Charged at the time of financial finalizations. Covers independent auditor signatures.
                    </p>
                  </div>
                )}

                <div className="space-y-3 pt-2">
                  <div className="flex items-center gap-2 text-xs text-blue-100">
                    <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Includes continuous unlimited call consultation</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-blue-100">
                    <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Zero late-filing penalty guarantee from KGKP</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-blue-100">
                    <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Dedicated CA-Led account manager assignment</span>
                  </div>
                </div>
              </div>

              <button
                id="btn-apply-calculated-package"
                onClick={handleApplyPackage}
                className="w-full mt-6 bg-white text-[#023C6C] hover:bg-slate-50 font-bold py-4 px-8 rounded-full flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer shadow-xl hover:scale-[1.01] group text-sm uppercase tracking-wide"
              >
                Establish Custom Retainer
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>

              <p className="text-3xs text-blue-200 text-center mt-5 leading-relaxed font-sans">
                Notice: Calculations serve as an executive guideline. Our advisory specialists refine fees based on complex multi-state elements or advanced transaction models during direct calls.
              </p>
            </div>

            {/* Clay Style Trust Box */}
            <div className="bg-white rounded-3xl p-6 mt-6 border border-gray-100 shadow-xs flex items-center gap-4">
              <div className="h-12 w-12 rounded-2xl bg-[#023C6C]/10 flex items-center justify-center text-[#023C6C] shrink-0 font-display font-extrabold text-sm">
                CA
              </div>
              <div>
                <h4 className="text-sm font-bold text-gray-900 leading-snug">
                  Uncompromised Integrity. Professional Diligence.
                </h4>
                <p className="text-xs text-gray-500 mt-0.5 leading-normal">
                  KGKP operates subject to direct regulatory codes under the ICAI. All calculations comply with national norms.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
