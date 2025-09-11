import React from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import HealthInfoSection from './components/HealthInfoSection';
import SymptomsSection from './components/SymptomsSection';
import OrderForm from './components/OrderForm';
import HowItWorksSection from './components/HowItWorksSection';
import UsageInstructions from './components/UsageInstructions';
import TestimonialsSection from './components/TestimonialsSection';
import FAQSection from './components/FAQSection';
import FinalCTASection from './components/FinalCTASection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <HealthInfoSection />
        <SymptomsSection />
        <OrderForm />
        <HowItWorksSection />
        <UsageInstructions />
        <TestimonialsSection />
        <FAQSection />
        <FinalCTASection />
      </main>
      <Footer />
    </div>
  );
}

export default App;

// https://suger.healthsl.online/order/#order_form