import { Service, Industry, ComplianceDue, InsightArticle } from './types';

export const SERVICES_DATA: Service[] = [
  {
    id: 'gst-filing',
    title: 'GST Filing & Reconciliation',
    category: 'taxation',
    shortDescription: 'Smooth GST return preparation, filing, and rigorous Input Tax Credit (ITC) optimization.',
    detailedDescription: 'In the complex world of GST, manual errors cost heavily. We manage end-to-end GST filings, perform robust 2B vs Purchase Register reconciliations, track blocked credits, and assist in departmental queries or audits.',
    checklist: [
      'GSTR-1 (Outward Supplies) filing on or before due date',
      'GSTR-3B (Monthly Summary Return) with smart ITC offset',
      'Continuous GSTR-2B reconciliation using automated tech scripts',
      'Annual Returns (GSTR-9 & GSTR-9C) compilation and filing',
      'E-Way Bill advisory and GST Registration setup'
    ],
    documentsRequired: [
      'Sales Register & Outward Invoices',
      'Purchase Register & Inward Invoices (with supplier GSTINs)',
      'Bank Statement showing transactions',
      'Login access to GST Portal or designated sub-user credentials'
    ],
    timeline: 'Monthly (Filings due on 11th and 20th of succeeding month)',
    estimatedFee: 'Custom Based on Volume',
    iconName: 'ReceiptPercent',
    badge: 'Popular'
  },
  {
    id: 'income-tax',
    title: 'Income Tax Planning & Filing',
    category: 'taxation',
    shortDescription: 'Tax planning, Corporate ITR filing, Advance Tax computations, and Representation.',
    detailedDescription: 'Strategic corporate planning is key to enterprise growth. We assist companies, LLPs, and individuals in calculating tax liabilities, maximizing Section 80IAC/80 Exemptions, filing TDS returns, and representing cases before Tax authorities.',
    checklist: [
      'Customized tax structuring to minimize overall tax burden legally',
      'Accurate computation of quarterly Advance Tax liabilities',
      'Preparation and filing of Corporate and Individual ITR forms',
      'Quarterly TDS Return filing (Form 24Q, 26Q, 27Q)',
      '12A & 80G tax exemptions processing for non-profits'
    ],
    documentsRequired: [
      'Audited Financial Statements (Balance Sheet & P&L)',
      'AIS (Annual Information Statement) & Form 26AS',
      'TDS certificates & tax payment challans',
      'Form 16/16A (if applicable)'
    ],
    timeline: 'Annual Filings (July 31st for individuals, Oct 31st for audited firms)',
    estimatedFee: 'Flat recurring or Volume based',
    iconName: 'FileText'
  },
  {
    id: 'audit-services',
    title: 'Statutory & Tax Audit',
    category: 'audit',
    shortDescription: 'Rigorous financial audits validating company books for regulatory bodies.',
    detailedDescription: 'Our audit process provides high-level business intelligence, not just compliance. We analyze your internal financial controls (IFC), verify physical/digital transaction audit trails, and deliver objective statutory reports.',
    checklist: [
      'Statutory Audit under Section 139 of the Companies Act 2013',
      'Tax Audit under Section 44AB of the Income Tax Act 1961',
      'Internal Audit assessing controls, operational leaking, and ERP gaps',
      'Transfer Pricing audit & Form 3CEB reporting for global transactions',
      'Forensic Audits and customized Due Diligence folders for investors'
    ],
    documentsRequired: [
      'Trial Balance & Ledger Accounts',
      'Bank Reconciliation Statements (BRS)',
      'Physical Asset Register & Stock Verification sheets',
      'Invoices, voucher files, board minutes, and agreement copies'
    ],
    timeline: 'Typically June to September (Filing by September 30th / October 31st)',
    estimatedFee: 'Based on Revenue Scale',
    iconName: 'FileCheck2',
    badge: 'Critical'
  },
  {
    id: 'roc-compliance',
    title: 'ROC Compliance & Filing',
    category: 'compliance',
    shortDescription: 'Maintenance of corporate registers, annual filings, and legal secretariat services.',
    detailedDescription: 'Avoid heavy MCA penalties. We handle all recurring Registrar of Companies (ROC) obligations, from holding annual general meetings, drafting board minutes, to submitting required statutory forms to the Ministry of Corporate Affairs.',
    checklist: [
      'Filing of Annual Financial Statements (Form AOC-4)',
      'Filing of Annual Return (Form MGT-7/MGT-7A)',
      'Drafting of Board Meetings, AGM minutes, and statutory registers',
      'Filing of event-based forms (Director changes DIR-12, capital updates)',
      'KYC of Active Directors (DIR-3 KYC) filed annually'
    ],
    documentsRequired: [
      'Approved Balance Sheet, P&L, and Director Report',
      'Details of board meetings conducted during the fiscal year',
      'List of active shareholders and directors'
    ],
    timeline: 'Annual (Within 30/60 days of Annual General Meeting)',
    estimatedFee: 'Subscription Plan',
    iconName: 'Building'
  },
  {
    id: 'startup-registration',
    title: 'Startup & Entity Registration',
    category: 'compliance',
    shortDescription: 'Incorporate Private Limited, LLP, Partnership, and register under DPIIT for tax tax breaks.',
    detailedDescription: 'Launch your project with the ideal legal foundation. We handle complete documentation for corporate formation, reserve corporate names, acquire DSC/DIN, and register you under the DPIIT Startup India scheme to access exclusive tax benefits.',
    checklist: [
      'Name approval routing with Ministry of Corporate Affairs (SPANe+)',
      'Drafting of Memorandum & Articles of Association (MOA & AOA)',
      'Acquisitions of Digital Signatures (DSC) for primary directors',
      'DPIIT Startup India Recognition application',
      'MSME Udyam, PAN, TAN, and initial bank account opening support'
    ],
    documentsRequired: [
      'PAN, Aadhaar/Passport of promoters',
      'Latest electricity bill & NOC of the proposed registered office',
      'Passport size photographs and digital signatures metadata'
    ],
    timeline: '7 - 12 Working Days',
    estimatedFee: 'Fixed Package',
    iconName: 'Rocket',
    badge: 'Launch'
  },
  {
    id: 'accounting-bookkeeping',
    title: 'Accounting & Virtual CFO',
    category: 'advisory',
    shortDescription: 'Outsourced real-time accounting, payroll setup, and expert virtual CFO strategic direction.',
    detailedDescription: 'Our modular accounting team acts as your dedicated back office. We handle continuous accounting in cloud-based software (QuickBooks / Zoho Books / Tally), prepare monthly MIS reporting folders, and provide a seasoned virtual CFO to pilot financial growth strategy.',
    checklist: [
      'Daily transactional entry matching and banking reconciliation',
      'Payroll processing, salary structuring, and PF/ESIC computation',
      'Monthly Management Information System (MIS) reports',
      'Accounts Receivable (AR) & Accounts Payable (AP) management',
      'Cash flow forecasting, budget tracking, and burn rate management'
    ],
    documentsRequired: [
      'Bank & feed Statements',
      'Invoices (Sales + Purchases)',
      'Expense vouchers, bills, or receipt captures (Dext/Hubdoc)',
      'Existing accounting ledger backup (if migrating)'
    ],
    timeline: 'Ongoing Monthly Engagement',
    estimatedFee: 'Monthly Retainer',
    iconName: 'Calculator'
  },
  {
    id: 'ngo-registration',
    title: 'NGO Registration & Sec 8',
    category: 'compliance',
    shortDescription: 'Incorporating Trust, Society, or Section 8 Company, with quick progress on 12A/80G approvals.',
    detailedDescription: 'Build transparent charitable organizations. We formulate stable structures, handle legal filings for foundations, and fast-track 12A and 80G registrations so your organization is legally capable of offering tax exemptions to donors.',
    checklist: [
      'Incorporation of Section 8 (Non-Profit Special Licenses) Company',
      'Drafting of public charitable Trust deeds or Society bylaws',
      'Registration under Income Tax Section 12A & 80G (provisional & final)',
      'CSR Form-1 filings with MCA to qualify for Corporate Social Responsibility funding',
      'FCRA Registration advisory for international funding'
    ],
    documentsRequired: [
      'Promoters identification profile proofs',
      'Formulated objectives, mission summary, and initial budget guidelines',
      'Address evidence of registered non-profit physical base'
    ],
    timeline: '15 - 25 Working Days',
    estimatedFee: 'Optimized package for Social Impact',
    iconName: 'HeartHandshake'
  },
  {
    id: 'financial-advisory',
    title: 'Corporate Financial Advisory',
    category: 'advisory',
    shortDescription: 'Enterprise valuation reports, debt syndication, and financial model due diligence.',
    detailedDescription: 'Accelerate corporate value. We provide institutional-grade modeling, compile CMA statements for bank loan syndication, assist founders in equity valuations for venture funding rounds, and pilot financial due diligence.',
    checklist: [
      'Institutional Business Valuation using Discounted Cash Flow (DCF)',
      'Compilation of Credit Monitoring Arrangement (CMA) projections',
      'Pitch deck financial modeling and cap table simulation',
      'M&A transaction structuring and strategic due diligence advisory',
      'Capital restructuring reviews for stressed or fast-expanding units'
    ],
    documentsRequired: [
      '3-5 Years Historical Audited Accounts',
      'Growth model inputs & market projections',
      'Active capital structure & loan statements'
    ],
    timeline: 'Project-Based Milestones',
    estimatedFee: 'Quote on Retainer basis',
    iconName: 'LineChart'
  }
];

export const INDUSTRIES_DATA: Industry[] = [
  {
    id: 'tech-startups',
    title: 'Tech & SaaS Companies',
    description: 'We structure cross-border IP holdings, evaluate SaaS metrics tracking, and navigate complex seed/VC round compliance.',
    challenges: [
      'Section 80IAC Tax Exemption application approval bottlenecks',
      'Complex ESOP structuring and tracking setup',
      'FDI & FEMA reporting filings for international venture capital'
    ],
    solutions: [
      'Proactive DPIIT setup followed by immediate Section 80IAC file preparation',
      'Customized ESOP trust models aligned with current IT Rules',
      'Direct filing representation with the Reserve Bank of India (FIRM portal)'
    ],
    iconName: 'Laptop'
  },
  {
    id: 'e-commerce',
    title: 'E-Commerce & Retailers',
    description: 'Optimizing high-volume multi-state GST reconciliations, inventory tax offsets, and payment gateway settlement auditing.',
    challenges: [
      'Reconciliation of TCS/TDS deducted by Amazon, Flipkart, Shopify gateways',
      'Keeping track of dynamic inter-state inventory transfers (GST/IGST)',
      'Extremely high volumes of sales returns causing massive transaction mismatches'
    ],
    solutions: [
      'Automated reconciliation engine parsing Amazon/Flipkart reports against GST returns',
      'Rigorous GSTR-2B compliance mapping to secure maximum Input Tax Credit (ITC)',
      'Consolidated monthly accounting mapping with automated Shopify APIs'
    ],
    iconName: 'ShoppingBag'
  },
  {
    id: 'manufacturing',
    title: 'Manufacturing & E-Way Bills',
    description: 'Structuring robust cost accounting matrix lines, navigating GST job work guidelines, and optimizing capital assets incentive claims.',
    challenges: [
      'GST compliance for Job Work scenarios (Form GST ITC-04 audits)',
      'Complex calculation of raw materials inputs vs final product yields',
      'Heavy depreciation claims optimization for plant and machinery purchases'
    ],
    solutions: [
      'Real-time ITC tracking of physical stock sent out on job work schedules',
      'Strategic tax planning using Section 32 depreciation rules to maximize cash liquidity',
      'Detailed monthly audit checklists targeting production yield loss margins'
    ],
    iconName: 'Factory'
  },
  {
    id: 'healthcare',
    title: 'Healthcare & Research Units',
    description: 'Simplifying GST exemptions rules for medical diagnostic institutions while managing taxable medical supply units.',
    challenges: [
      'Complex partial-reversal computations (GST Rules 42 & 43) on medical operations',
      'Strict legal structure compliance for non-profit hospital foundations',
      'Incentives audit tracks for medical technology research R&D projects'
    ],
    solutions: [
      'Clear, audit-ready apportionments of inward inputs between taxable pharmaceuticals vs tax-exempt procedures',
      'Section 8 foundation formations with 12A/80G status tracking',
      'Audit report mapping for R&D tax credit approvals'
    ],
    iconName: 'Stethoscope'
  },
  {
    id: 'real-estate',
    title: 'Real Estate & Infrastructure',
    description: 'Managing intricate RERA regulations, complex Joint Development Agreements (JDA), and ITC eligibility guidelines on construction materials.',
    challenges: [
      'Filing complex commercial lease GST regimes',
      'Tracking project cost apportionments to qualify for low 1% or 5% residential rates',
      'Reconciliation of reverse charge mechanism (RCM) liabilities on un-registered supplier inputs'
    ],
    solutions: [
      'Robust JDA tax structuring minimizing upfront GST capital liabilities',
      'Detailed monthly RERA bank account track compilations',
      'RCM liability logs integrated with GST return workflows'
    ],
    iconName: 'Home'
  },
  {
    id: 'ngo',
    title: 'NGOs & Trusts',
    description: 'Protecting status licenses, maintaining CSR transparency metrics, and ensuring FCRA rules compliance for international aid.',
    challenges: [
      'Annual due-diligence filings threating 12A/80G exemption cancellations',
      'Filing of complicated Form 10BD statements for donor tax claims',
      'Tracking global funding allocations compliant with stringent FCRA statutory rules'
    ],
    solutions: [
      'Comprehensive preparation of board books and digital tracking audit sheets ready for dynamic audits',
      'Automated donor certificate generation engine feeding the IT department directly',
      'FCRA bank account auditing processes preventing non-compliance notifications'
    ],
    iconName: 'Heart'
  }
];

export const COMPLIANCE_DATES: ComplianceDue[] = [
  {
    id: 'gstr1',
    act: 'GST Act, 2017',
    formName: 'GSTR-1 (Monthly)',
    description: 'Outward supplies statement of invoices and credit-debit notes for taxpayers with turnover > ₹5 Cr or opting for monthly filing.',
    dueDate: '2026-06-11',
    penaltyDescription: '₹50 per day of delay (₹20 for Nil returns)',
    status: 'critical'
  },
  {
    id: 'gstr3b',
    act: 'GST Act, 2017',
    formName: 'GSTR-3B (Monthly)',
    description: 'Consolidated summary return filing of outer sales, Input Tax Credit claims, and final net tax payment offset.',
    dueDate: '2026-06-20',
    penaltyDescription: '₹50 per day + 18% p.a. interest on unpaid cash tax liability',
    status: 'critical'
  },
  {
    id: 'tds-q4',
    act: 'Income Tax, 1961',
    formName: 'Form 24Q & 26Q (Q4)',
    description: 'Quarterly statement of TDS deducted on salary (24Q) and non-salary payments like contracts, rent, professional fee (26Q).',
    dueDate: '2026-05-31',
    penaltyDescription: '₹200 per day till filed + potential late collection interest (1.5%/month)',
    status: 'critical'
  },
  {
    id: 'itr-indiv',
    act: 'Income Tax, 1961',
    formName: 'ITR-1 / ITR-2 / ITR-4',
    description: 'Annual Income Tax returns filing for salaried individuals, consultants, and professionals without statutory audit regulations.',
    dueDate: '2026-07-31',
    penaltyDescription: 'Up to ₹5,000 late fee under Sec 234F + 1% per month interest on tax due',
    status: 'upcoming'
  },
  {
    id: 'dir3kyc',
    act: 'Companies Act, 2013',
    formName: 'DIR-3 KYC',
    description: 'Mandatory annual identification verification filing for every individual holding an Active Director Identification Number (DIN).',
    dueDate: '2026-09-30',
    penaltyDescription: 'Deactivation of DIN + flat ₹5,000 lookup fee on late filing',
    status: 'standard'
  },
  {
    id: 'aoc4',
    act: 'Companies Act, 2013',
    formName: 'Form AOC-4',
    description: 'Mandatory annual filing of the company physical balance sheet, balance notes, profit and loss account, and director boards statement to MCA.',
    dueDate: '2026-10-29',
    penaltyDescription: '₹100 per day of delay per company without upper cap limits',
    status: 'standard'
  }
];

export const INSIGHTS_ARTICLES: InsightArticle[] = [
  {
    id: 'saas-tax',
    title: 'Strategic GST Optimization Guide for SaaS Startups',
    category: 'Startup',
    readTime: '6 min read',
    date: 'May 18, 2026',
    summary: 'Analyze how software-as-a-service entities can optimize cross-border export GST rules, apply for LUT (Letter of Undertaking), and secure maximum refund payouts.',
    author: 'CA. Anil K.P., Managing Partner',
    imageUrl: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'section-80iac',
    title: 'DPIIT & Section 80-IAC: Complete Tax Holidays Decoded',
    category: 'Corporate Law',
    readTime: '8 min read',
    date: 'May 10, 2026',
    summary: 'How early-stage startups can apply successfully to the Inter-Ministerial Board to qualify for a lucrative 3-year full Income Tax exemption.',
    author: 'CA. Anil K.P., Managing Partner',
    imageUrl: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'forensic-controls',
    title: 'Tightening Internal Controls Before Annual Audits',
    category: 'Audit',
    readTime: '5 min read',
    date: 'April 28, 2026',
    summary: 'Our proprietary operational advisory listing internal accounting protocols to eliminate transaction leakage, wire frauds, and double invoicing.',
    author: 'CA. Anil K.P., Managing Partner',
    imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=600&auto=format&fit=crop'
  }
];
