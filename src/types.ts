export interface Service {
  id: string;
  title: string;
  category: 'taxation' | 'compliance' | 'audit' | 'advisory';
  shortDescription: string;
  detailedDescription: string;
  checklist: string[];
  documentsRequired: string[];
  timeline: string;
  estimatedFee: string;
  iconName: string;
  badge?: string;
}

export interface Industry {
  id: string;
  title: string;
  description: string;
  challenges: string[];
  solutions: string[];
  iconName: string;
}

export interface ConsultationRequest {
  id: string;
  name: string;
  email: string;
  phone: string;
  companyName: string;
  turnover: string;
  serviceType: string;
  preferredDate: string;
  preferredTime: string;
  message?: string;
  createdAt: string;
  status: 'pending' | 'confirmed';
}

export interface ComplianceDue {
  id: string;
  act: string;
  formName: string;
  description: string;
  dueDate: string;
  penaltyDescription: string;
  status: 'critical' | 'upcoming' | 'standard';
}

export interface InsightArticle {
  id: string;
  title: string;
  category: 'Tax' | 'Corporate Law' | 'Startup' | 'Audit';
  readTime: string;
  date: string;
  summary: string;
  author: string;
  imageUrl: string;
}
