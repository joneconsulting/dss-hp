import { useState } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import ServicesSection from './components/ServicesSection';
import AboutSection from './components/AboutSection';
import KeyFeaturesSection from './components/KeyFeaturesSection';
import CaseStudiesSection from './components/CaseStudiesSection';
import CTABanner from './components/CTABanner';
import PricingSection from './components/PricingSection';
import FAQSection from './components/FAQSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

function App() {
  const [language, setLanguage] = useState('ko');

  return (
    <div className="w-full bg-white">
      <Header language={language} onLanguageChange={setLanguage} />
      <HeroSection language={language} />
      <ServicesSection language={language} />
      <AboutSection language={language} />
      <KeyFeaturesSection language={language} />
      <CaseStudiesSection language={language} />
      <CTABanner language={language} />
      <PricingSection language={language} />
      <FAQSection language={language} />
      <ContactSection language={language} />
      <Footer language={language} />
    </div>
  );
}

export default App;
