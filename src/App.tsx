import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { ArtGallery } from './components/ArtGallery';
import { CustomOrders } from './components/CustomOrders';
import { Testimonials } from './components/Testimonials';
import { TechProjects } from './components/TechProjects';
import { AureliaSanctuary } from './components/AureliaSanctuary';
import { Journey } from './components/Journey';
import { Achievements } from './components/Achievements';
import { CurrentlyLearning } from './components/CurrentlyLearning';
import { Contact } from './components/Contact';

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'about', 'skills', 'art', 'orders', 'testimonials', 'projects', 'aurelia', 'journey', 'achievements', 'learning', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F4EF] text-[#111111] selection:bg-[#990000] selection:text-[#F7F4EF] relative">
      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />
      <main>
        <Hero onNavigate={handleNavigate} />
        <About onNavigate={handleNavigate} />
        <Skills />
        <ArtGallery />
        <CustomOrders />
        <Testimonials />
        <TechProjects />
        <AureliaSanctuary />
        <Journey />
        <Achievements />
        <CurrentlyLearning />
        <Contact />
      </main>
    </div>
  );
}
