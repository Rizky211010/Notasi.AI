'use client';

import { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ConverterPage from './pages/ConverterPage';
import DashboardPage from './pages/DashboardPage';
import DesignSystemPage from './pages/DesignSystemPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
// import PricingPage from './pages/PricingPage'; // Fitur berbayar dinonaktifkan
import FAQPage from './pages/FAQPage';
import ContactPage from './pages/ContactPage';
import BalokToAngkaPage from './pages/BalokToAngkaPage';
import AngkaToBalokPage from './pages/AngkaToBalokPage';
import EditorPage from './pages/EditorPage';

export default function App() {
  const [activePage, setActivePage] = useState('home');

  const renderPage = () => {
    switch (activePage) {
      case 'home':
        return <HomePage setPage={setActivePage} />;
      case 'converter':
        return <ConverterPage />;
      case 'balok-to-angka':
        return <BalokToAngkaPage setPage={setActivePage} />;
      case 'angka-to-balok':
        return <AngkaToBalokPage setPage={setActivePage} />;
      case 'editor':
        return <EditorPage setPage={setActivePage} />;
      case 'dashboard':
        return <DashboardPage />;
      case 'login':
        return <LoginPage setPage={setActivePage} />;
      case 'register':
        return <RegisterPage setPage={setActivePage} />;
      // case 'pricing': // Fitur berbayar dinonaktifkan
      //   return <PricingPage setPage={setActivePage} />;
      case 'faq':
        return <FAQPage setPage={setActivePage} />;
      case 'contact':
        return <ContactPage setPage={setActivePage} />;
      case 'design-system':
        return <DesignSystemPage />;
      default:
        return <HomePage setPage={setActivePage} />;
    }
  };

  // Pages without footer
  const noFooterPages = ['login', 'register', 'editor'];
  const showFooter = !noFooterPages.includes(activePage);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-indigo-100 selection:text-indigo-700 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-indigo-200/30 blur-[120px]" />
        <div className="absolute top-[20%] -right-[10%] w-[40%] h-[40%] rounded-full bg-violet-200/30 blur-[120px]" />
        <div className="absolute -bottom-[10%] left-[20%] w-[60%] h-[40%] rounded-full bg-blue-200/20 blur-[120px]" />
        <div className="absolute inset-0 bg-grid-indigo-200/20 [mask-image:linear-gradient(to_bottom,white,transparent)]" />
      </div>

      <Navbar activePage={activePage} setPage={setActivePage} />
      
      {/* Page Content */}
      <div className="min-h-screen relative z-10">
        {renderPage()}
      </div>

      {/* Footer */}
      {showFooter && <Footer />}
    </div>
  );
}
