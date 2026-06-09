import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutUsSection from './components/AboutUsSection';
import ServicesSection from './components/ServicesSection';
import BlogsSection from './components/BlogsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ServiceDetailPage from './components/ServiceDetailPage';
import ContactAndBooking from './components/ContactAndBooking';

// Data mapping & Types
import { SERVICES_DATA } from './data';
import { AnimatePresence } from 'motion/react';

export default function App() {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState('');
  const [activeServiceId, setActiveServiceId] = useState<string | null>(null);

  const triggerBookingWithServiceState = (serviceTitle: string) => {
    setPreselectedService(serviceTitle);
    setBookingModalOpen(true);
  };

  const handleClearPreselected = () => {
    setPreselectedService('');
  };

  const handleNavigateToSection = (id: string) => {
    setActiveServiceId(null);
    window.history.pushState(null, "", "/");
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  };

  const handleSelectServiceFromNavbar = (serviceId: string) => {
    setActiveServiceId(serviceId);
    if (serviceId) {
      window.history.pushState({ serviceId }, "", `/services/${serviceId}`);
      window.scrollTo({ top: 0, behavior: 'instant' });
    } else {
      window.history.pushState(null, "", "/");
    }
  };

  useEffect(() => {
    const handleLocationChange = () => {
      const path = window.location.pathname;
      const match = path.match(/^\/services\/([^/]+)/);
      if (match) {
        setActiveServiceId(match[1]);
        window.scrollTo({ top: 0, behavior: 'instant' });
      } else {
        setActiveServiceId(null);
      }
    };

    handleLocationChange();

    window.addEventListener('popstate', handleLocationChange);
    return () => {
      window.removeEventListener('popstate', handleLocationChange);
    };
  }, []);

  const activeServiceDetails = SERVICES_DATA.find(svc => svc.id === activeServiceId) || null;

  return (
    <div className="min-h-screen bg-white overflow-hidden text-gray-950 antialiased selection:bg-[#023C6C]/10 selection:text-[#023C6C]">
      <Navbar
        onOpenBooking={() => setBookingModalOpen(true)}
        onSelectServiceTab={handleSelectServiceFromNavbar}
        onNavigateToSection={handleNavigateToSection}
      />
      
      {activeServiceDetails ? (
        <ServiceDetailPage 
          service={activeServiceDetails}
          onBack={() => {
            setActiveServiceId(null);
            window.history.pushState(null, "", "/");
            window.scrollTo({ top: 0, behavior: 'instant' });
          }}
          onBookConsultation={triggerBookingWithServiceState}
        />
      ) : (
        <>
          <Hero 
            onOpenBooking={() => setBookingModalOpen(true)}
            onExploreServices={() => {
              const el = document.getElementById('services-section');
              if (el) {
                el.scrollIntoView({ behavior: 'smooth' });
              }
            }}
          />
          <AboutUsSection />
          <ServicesSection 
            onSelectService={handleSelectServiceFromNavbar}
            onBookConsultation={triggerBookingWithServiceState}
          />
          <BlogsSection />
          <ContactSection />
        </>
      )}

      <Footer 
        onNavigateToSection={handleNavigateToSection}
        onOpenBooking={() => setBookingModalOpen(true)}
      />

      {/* Booking Form Overlay / Modal */}
      <AnimatePresence>
        {bookingModalOpen && (
          <ContactAndBooking
            preselectedService={preselectedService}
            onClearPreselected={handleClearPreselected}
            isOpenAsModal={true}
            onCloseModal={() => setBookingModalOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Floating WhatsApp Bubble */}
      <a
        id="whatsapp-floating-bubble"
        href="https://wa.me/916360646164?text=Hello%20KGKP%20Consultancy!%20I%20am%20viewing%20your%20modern%20advisory%20website%20and%2520would%2520like%2520fast%2520clarifications."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-30 bg-emerald-500 hover:bg-emerald-400 text-white rounded-full h-12 w-12 hover:w-44 flex items-center justify-center gap-2 overflow-hidden shadow-xl hover:shadow-emerald-500/20 active:scale-95 transition-all duration-300 cursor-pointer group px-3"
      >
        <svg 
          className="w-6 h-6 fill-current shrink-0" 
          viewBox="0 0 24 24"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-4.821 4.754a8.132 8.132 0 01-4.13-1.127l-.297-.175-3.078.807.822-3-.191-.304a8.126 8.126 0 01-1.245-4.251c0-4.481 3.645-8.126 8.126-8.126 2.17 0 4.21.845 5.746 2.38 1.536 1.535 2.381 3.576 2.381 5.746 0 4.482-3.645 8.126-8.127 8.126m6.307-15.555A10.368 10.368 0 0012.651 2c-5.734 0-10.399 4.665-10.399 10.4 0 1.832.479 3.621 1.39 5.216L2 22l4.493-1.178a10.354 10.354 0 004.958 1.259h.005c5.732 0 10.397-4.665 10.397-10.4 0-2.81-1.093-5.45-3.08-7.437z"/>
        </svg>
        <span className="text-xs font-bold font-sans whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          Chat with active CA
        </span>
      </a>
    </div>
  );
}
