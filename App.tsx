import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MenuSection from './components/MenuSection';
import ReviewsSection from './components/ReviewsSection';
import AiWaiter from './components/AiWaiter';
import ContactInfo from './components/ContactInfo';
import Footer from './components/Footer';

function App() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar onNavigate={scrollToSection} />
      <Hero onCtaClick={() => scrollToSection('menu')} onNavigate={scrollToSection} />
      <MenuSection />
      <AiWaiter />
      <ReviewsSection />
      <ContactInfo />
      <Footer />
    </div>
  );
}

export default App;