
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Home from './components/Home';
import About from './components/About';
import Contact from './components/Contact';
import Consultation from './components/Consultation';
import ServiceDetail from './components/ServiceDetail';
import Footer from './components/Footer';

enum Page {
  Home = 'Home',
  About = 'About',
  Contact = 'Contact',
  Consultation = 'Consultation',
  ServiceDetail = 'ServiceDetail'
}

export type ServiceId = 'data' | 'focus' | 'plan';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.Home);
  const [activeService, setActiveService] = useState<ServiceId>('data');

  // Smooth scroll to top when changing pages
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage, activeService]);

  const handleNavigateToService = (serviceId: ServiceId) => {
    setActiveService(serviceId);
    setCurrentPage(Page.ServiceDetail);
  };

  const renderPage = () => {
    switch (currentPage) {
      case Page.Home:
        return <Home onNavigate={setCurrentPage} onNavigateService={handleNavigateToService} />;
      case Page.About:
        return <About />;
      case Page.Contact:
        return <Contact />;
      case Page.Consultation:
        return <Consultation />;
      case Page.ServiceDetail:
        return <ServiceDetail serviceId={activeService} onNavigate={setCurrentPage} />;
      default:
        return <Home onNavigate={setCurrentPage} onNavigateService={handleNavigateToService} />;
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Navbar 
        currentPage={currentPage} 
        onNavigate={setCurrentPage} 
      />
      <main className="flex-grow">
        {renderPage()}
      </main>
      <Footer onNavigate={setCurrentPage} />
    </div>
  );
};

export default App;
export { Page };
