import React from 'react';
import { Sparkles, ArrowRight, Compass, Palette, Code, Feather } from 'lucide-react';

interface HeroProps {
  onNavigate: (sectionId: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  return (
    <section id="hero" className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 overflow-hidden bg-[#F7F4EF]">
      {/* Decorative ambient background glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#990000]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-[#111111]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Content */}
          <div className="lg:col-span-7 text-left space-y-6">
            
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#990000]/10 border border-[#990000]/20 text-[#990000] text-xs font-semibold tracking-[0.2em] uppercase shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#990000]" />
              <span>Where creativity meets technology.</span>
            </div>

            <div className="space-y-3">
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-serif font-extrabold text-[#111111] tracking-tight leading-[1.1]">
                Bisma Fatima <span className="text-[#990000] italic">Meer</span>
              </h1>
              
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-medium text-[#111111]/70 pt-1">
                <span className="flex items-center gap-1 bg-[#EFECE6] px-3 py-1.5 rounded-lg border border-[#111111]/10 shadow-xs">
                  <Palette className="w-4 h-4 text-[#990000]" /> Artist
                </span>
                <span className="text-[#111111]/30">•</span>
                <span className="flex items-center gap-1 bg-[#EFECE6] px-3 py-1.5 rounded-lg border border-[#111111]/10 shadow-xs">
                  <Feather className="w-4 h-4 text-[#990000]" /> Calligraphy Artist
                </span>
                <span className="text-[#111111]/30">•</span>
                <span className="flex items-center gap-1 bg-[#EFECE6] px-3 py-1.5 rounded-lg border border-[#111111]/10 shadow-xs">
                  <Code className="w-4 h-4 text-[#990000]" /> Developer
                </span>
                <span className="text-[#111111]/30">•</span>
                <span className="flex items-center gap-1 bg-[#EFECE6] px-3 py-1.5 rounded-lg border border-[#111111]/10 shadow-xs">
                  <Sparkles className="w-4 h-4 text-[#990000]" /> Digital Creator
                </span>
              </div>
            </div>

            <p className="text-base sm:text-lg text-[#111111]/80 font-light leading-relaxed max-w-2xl">
              I'm a 15-year-old pre-medical student and creative learner passionate about art, Arabic calligraphy, web development, e-commerce, digital marketing, programming, freelancing, and technology.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={() => onNavigate('art')}
                className="flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#990000] text-[#F7F4EF] font-bold text-xs uppercase tracking-widest shadow-lg hover:bg-[#7a0000] transition-all cursor-pointer group"
              >
                <span>Explore My Work</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => onNavigate('contact')}
                className="flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#EFECE6] text-[#111111] font-bold text-xs uppercase tracking-widest border border-[#111111]/20 hover:bg-[#111111]/5 transition-all cursor-pointer"
              >
                <Compass className="w-4 h-4 text-[#990000]" />
                <span>Let's Connect</span>
              </button>
            </div>

            {/* Quick stats / highlight pills */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#111111]/10 max-w-xl">
              <div className="bg-[#EFECE6] backdrop-blur-sm p-4 rounded-2xl border border-[#111111]/10 shadow-xs">
                <span className="block text-2xl font-serif font-bold text-[#111111]">15</span>
                <span className="text-[10px] uppercase tracking-widest text-[#111111]/60 font-medium">Years Old • Driven</span>
              </div>
              <div className="bg-[#EFECE6] backdrop-blur-sm p-4 rounded-2xl border border-[#111111]/10 shadow-xs">
                <span className="block text-2xl font-serif font-bold text-[#990000]">Pre-Med</span>
                <span className="text-[10px] uppercase tracking-widest text-[#111111]/60 font-medium">Student in Pakistan</span>
              </div>
              <div className="bg-[#EFECE6] backdrop-blur-sm p-4 rounded-2xl border border-[#111111]/10 shadow-xs">
                <span className="block text-2xl font-serif font-bold text-[#111111]">Polymath</span>
                <span className="text-[10px] uppercase tracking-widest text-[#111111]/60 font-medium">Art meets Code</span>
              </div>
            </div>

          </div>

          {/* Right Column: Logo Visual Canvas */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            <div className="relative w-full max-w-md aspect-square rounded-3xl bg-[#EFECE6] border border-[#111111]/10 p-6 shadow-xl overflow-hidden flex flex-col justify-between backdrop-blur-xl">
              
              {/* Abstract decorative background elements inside card */}
              <div className="absolute top-0 right-0 w-48 h-48 bg-[#990000]/10 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-[#111111]/5 rounded-full blur-3xl pointer-events-none" />

              {/* Top Header of Card */}
              <div className="relative z-10 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#990000]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#111111]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#990000]/60" />
                </div>
                <span className="text-[10px] font-mono text-[#111111]/60 tracking-widest">PORTFOLIO.V2026</span>
              </div>

              {/* Center Logo Image Display */}
              <div className="relative z-10 flex flex-col items-center justify-center py-4 text-center">
                <div className="w-36 h-36 rounded-full overflow-hidden border-2 border-[#990000]/30 shadow-2xl mb-4 bg-[#F7F4EF] p-1 flex items-center justify-center">
                  <img 
                    src="/bisma_logo.jpg" 
                    alt="Bisma Fatima Meer Emblem" 
                    className="w-full h-full object-cover rounded-full"
                    referrerPolicy="no-referrer"
                    loading="eager"
                  />
                </div>
                <h3 className="font-serif italic font-bold text-2xl text-[#111111] mb-1">
                  Bisma Fatima Meer
                </h3>
                <p className="text-xs text-[#990000] font-medium max-w-xs px-4">
                  "Art is the poetry of the soul; code is the architecture of imagination."
                </p>
              </div>

              {/* Bottom Feature Badges in Card */}
              <div className="relative z-10 grid grid-cols-2 gap-2 pt-4 border-t border-[#111111]/10">
                <div className="bg-[#F7F4EF] p-3 rounded-xl border border-[#111111]/10 flex items-center gap-2.5">
                  <div className="p-2 rounded-lg bg-[#990000]/10 text-[#990000]">
                    <Feather className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-xs font-semibold text-[#111111]">Calligraphy</span>
                    <span className="text-[10px] text-[#111111]/60">Thuluth & Diwani</span>
                  </div>
                </div>

                <div className="bg-[#F7F4EF] p-3 rounded-xl border border-[#111111]/10 flex items-center gap-2.5">
                  <div className="p-2 rounded-lg bg-[#990000]/10 text-[#990000]">
                    <Code className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-xs font-semibold text-[#111111]">Developer</span>
                    <span className="text-[10px] text-[#111111]/60">React & Tailwind</span>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

