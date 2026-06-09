import React from 'react';
import { Service } from '../types';
import ServiceDetailLayout from './ServiceDetailLayout';

interface ServiceDetailPageProps {
  service: Service;
  onBack: () => void;
  onBookConsultation: (serviceTitle: string) => void;
}

export default function ServiceDetailPage({ service, onBack, onBookConsultation }: ServiceDetailPageProps) {
  return (
    <ServiceDetailLayout 
      service={service}
      onBack={onBack}
      onBookConsultation={onBookConsultation}
    />
  );
}
