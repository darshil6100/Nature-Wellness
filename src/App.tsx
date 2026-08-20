import { useState } from 'react';
import Hero from './components/Hero';
import AboutUs from './components/AboutUs';
import Services, { Service } from './components/Services';
import ServiceDetail from './components/ServiceDetail';
import Features from './components/Features';
import Footer from './components/Footer';
import ContactForm from './components/ContactForm';

export default function App() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  const openContactForm = () => setIsContactOpen(true);
  const closeContactForm = () => setIsContactOpen(false);

  const handleSelectService = (service: Service) => {
    setSelectedService(service);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackFromService = () => {
    setSelectedService(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (selectedService) {
    return (
      <div className="font-sans antialiased bg-white">
        <ServiceDetail
          service={selectedService}
          onBack={handleBackFromService}
          onOpenContactForm={openContactForm}
        />
        <ContactForm isOpen={isContactOpen} onClose={closeContactForm} />
      </div>
    );
  }

  return (
    <div className="font-sans antialiased bg-white">
      <Hero onOpenContactForm={openContactForm} />
      <AboutUs onOpenContactForm={openContactForm} />
      <Services onOpenContactForm={openContactForm} onSelectService={handleSelectService} />
      <Features onOpenContactForm={openContactForm} />
      <Footer onOpenContactForm={openContactForm} />
      <ContactForm isOpen={isContactOpen} onClose={closeContactForm} />
    </div>
  );
}