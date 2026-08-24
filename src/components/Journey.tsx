import React from 'react';
import { Sparkles, Microscope, Palette, Feather, Code, Briefcase } from 'lucide-react';
import { JOURNEY_STEPS } from '../data/portfolioData';

export const Journey: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Microscope': return <Microscope className="w-5 h-5 text-[#990000]" />;
      case 'Palette': return <Palette className="w-5 h-5 text-[#990000]" />;
      case 'Feather': return <Feather className="w-5 h-5 text-[#990000]" />;
      case 'Sparkles': return <Sparkles className="w-5 h-5 text-[#990000]" />;
      case 'Code': return <Code className="w-5 h-5 text-[#990000]" />;
      case 'Briefcase': return <Briefcase className="w-5 h-5 text-[#990000]" />;
      default: return <Sparkles className="w-5 h-5 text-[#990000]" />;
    }
  };

  return (
    <section id="journey" className="py-24 bg-[#F7F4EF] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#990000]/10 text-[#990000] text-xs font-semibold tracking-[0.2em] uppercase border border-[#990000]/20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>My Personal Story</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-[#111111] tracking-tight">
            The Journey So Far
          </h2>
          <p className="text-[#111111]/70 text-base sm:text-lg font-light leading-relaxed">
            Every passion builds upon the last. Here is how my interests in science, art, calligraphy, and technology have grown together.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative max-w-4xl mx-auto">
          
          {/* Vertical central line for desktop */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#990000] via-[#990000]/50 to-[#111111]/10 -translate-x-1/2 hidden md:block" />

          <div className="space-y-12">
            {JOURNEY_STEPS.map((step, index) => {
              const isEven = index % 2 === 0;
              return (
                <div 
                  key={step.step}
                  className={`relative flex flex-col md:flex-row items-start ${
                    isEven ? 'md:flex-row-reverse' : ''
                  } gap-8`}
                >
                  {/* Central Node Badge */}
                  <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-12 h-12 rounded-2xl bg-[#F7F4EF] border-2 border-[#990000] shadow-lg flex items-center justify-center z-10">
                    {getIcon(step.iconName)}
                  </div>

                  {/* Content Card */}
                  <div className="ml-16 md:ml-0 w-full md:w-[calc(50%-3rem)] bg-[#EFECE6] border border-[#111111]/10 rounded-3xl p-7 shadow-xl hover:border-[#990000]/50 transition-all backdrop-blur-xl">
                    <div className="flex items-center justify-between mb-3">
                      <span className="px-3 py-1 text-[10px] font-mono uppercase tracking-widest rounded-full bg-[#990000]/10 text-[#990000] border border-[#990000]/20 font-bold">
                        {step.year}
                      </span>
                      <span className="text-[10px] font-mono uppercase tracking-widest text-[#111111]/50">Phase 0{step.step}</span>
                    </div>

                    <h3 className="text-xl font-serif italic font-bold text-[#111111] mb-1">
                      {step.title}
                    </h3>
                    
                    <h4 className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#990000] mb-3 font-bold">
                      {step.subtitle}
                    </h4>

                    <p className="text-[#111111]/70 text-xs sm:text-sm font-light leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};

