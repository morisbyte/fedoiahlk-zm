import React, { useState, useEffect } from 'react';
import { Menu, X, Sparkles } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection, onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'hero', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'art', label: 'Gallery' },
    { id: 'orders', label: 'Order Now' },
    { id: 'testimonials', label: 'Testimonials' },
    { id: 'projects', label: 'Projects' },
    { id: 'aurelia', label: 'Aurelia' },
    { id: 'journey', label: 'Journey' },
    { id: 'achievements', label: 'Achievements' },
    { id: 'learning', label: 'Learning' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-45 transition-all duration-300 ${
      isScrolled 
        ? 'bg-[#F7F4EF]/90 backdrop-blur-md shadow-sm border-b border-[#111111]/10 py-3' 
        : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Brand Logo */}
        <button 
          onClick={() => handleClick('hero')}
          className="flex items-center gap-3 text-left group cursor-pointer"
        >
          <div className="w-10 h-10 rounded-full overflow-hidden border border-[#990000]/30 shadow-sm group-hover:scale-105 transition-transform flex-shrink-0 bg-[#EFECE6]">
            <img 
              src="/src/assets/images/bisma_logo_1787572354631.jpg" 
              alt="Bisma Fatima Meer Logo" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div>
            <span className="font-serif italic font-bold text-[#111111] text-base sm:text-lg tracking-tight block">
              Bisma Fatima Meer
            </span>
            <span className="text-[10px] tracking-[0.25em] uppercase text-[#990000] font-bold block">
              Artist & Developer
            </span>
          </div>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1 bg-[#EFECE6]/80 backdrop-blur-md border border-[#111111]/10 rounded-full px-5 py-2 shadow-sm">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleClick(item.id)}
                className={`px-3.5 py-1.5 text-xs uppercase tracking-widest font-semibold rounded-full transition-all duration-200 cursor-pointer ${
                  isActive 
                    ? 'bg-[#990000] text-[#F7F4EF] shadow-sm' 
                    : 'text-[#111111]/70 hover:text-[#111111] hover:bg-[#111111]/5'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Contact CTA (Desktop) */}
        <div className="hidden lg:block">
          <button
            onClick={() => handleClick('contact')}
            className="px-5 py-2 rounded-xl bg-[#990000] text-[#F7F4EF] text-xs uppercase tracking-widest font-bold shadow-md hover:bg-[#7a0000] hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
          >
            Let's Connect
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2.5 rounded-xl bg-[#EFECE6] border border-[#111111]/10 text-[#111111] hover:bg-[#111111]/5 transition-colors"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-[#F7F4EF]/98 backdrop-blur-2xl border-b border-[#111111]/10 shadow-2xl py-6 px-6 animate-fadeIn">
          <div className="flex flex-col space-y-2">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleClick(item.id)}
                  className={`text-left px-4 py-3 rounded-xl text-xs uppercase tracking-widest font-semibold transition-all ${
                    isActive 
                      ? 'bg-[#990000] text-[#F7F4EF] font-bold' 
                      : 'text-[#111111]/80 hover:bg-[#111111]/5'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <div className="pt-4 mt-2 border-t border-[#111111]/10">
              <button
                onClick={() => handleClick('contact')}
                className="w-full py-3 text-center rounded-xl bg-[#990000] text-[#F7F4EF] text-xs uppercase tracking-widest font-bold shadow-md"
              >
                Let's Connect
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

