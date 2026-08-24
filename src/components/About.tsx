import React from 'react';
import { BookOpen, Palette, Code, Briefcase, Sparkles, HeartPulse, GraduationCap } from 'lucide-react';

interface AboutProps {
  onNavigate: (sectionId: string) => void;
}

export const About: React.FC<AboutProps> = ({ onNavigate }) => {
  const pillars = [
    {
      icon: <GraduationCap className="w-5 h-5 text-[#990000]" />,
      title: "Pre-Medical Sciences",
      description: "Dedicated student in Pakistan building a robust foundation in biology, chemistry, and scientific reasoning."
    },
    {
      icon: <Palette className="w-5 h-5 text-[#990000]" />,
      title: "Art & Calligraphy",
      description: "Expressing beauty through traditional canvases, charcoal portraits, and classical Arabic calligraphy scripts."
    },
    {
      icon: <Code className="w-5 h-5 text-[#990000]" />,
      title: "Technology & Code",
      description: "Building responsive web applications, learning modern frameworks, and exploring secure digital architectures."
    },
    {
      icon: <Briefcase className="w-5 h-5 text-[#990000]" />,
      title: "Digital Business",
      description: "Exploring e-commerce concepts, Meta ads strategy, and digital marketing principles with creative vision."
    },
  ];

  const journeyPreview = [
    "Student",
    "Artist",
    "Calligraphy Artist",
    "Digital Creator",
    "Developer"
  ];

  return (
    <section id="about" className="py-24 bg-[#F7F4EF] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#990000]/10 text-[#990000] text-xs font-semibold tracking-[0.2em] uppercase border border-[#990000]/20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>About Bisma</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-[#111111] tracking-tight">
            Where Curiosity Knows No Boundaries
          </h2>
          <p className="text-[#111111]/70 text-base sm:text-lg font-light leading-relaxed">
            At 15 years old, I believe that science and art are not opposites—they are complementary expressions of curiosity, precision, and imagination.
          </p>
        </div>

        {/* Journey Flow Ribbon */}
        <div className="mb-20 bg-[#EFECE6] border border-[#111111]/10 rounded-3xl p-6 md:p-8 backdrop-blur-xl shadow-xs">
          <h3 className="text-center text-[10px] font-mono uppercase tracking-[0.3em] text-[#111111]/50 mb-6">
            Evolution of My Creative & Technical Journey
          </h3>
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4">
            {journeyPreview.map((step, index) => (
              <React.Fragment key={step}>
                <div className="flex items-center gap-2.5 bg-[#F7F4EF] px-4 py-2.5 rounded-xl border border-[#111111]/10 shadow-xs hover:border-[#990000] transition-colors">
                  <span className="w-6 h-6 rounded-lg bg-[#990000]/10 text-[#990000] text-xs font-bold flex items-center justify-center">
                    {index + 1}
                  </span>
                  <span className="text-xs uppercase tracking-widest font-semibold text-[#111111]">{step}</span>
                </div>
                {index < journeyPreview.length - 1 && (
                  <span className="text-[#111111]/30 hidden sm:inline font-bold">→</span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Four Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar, index) => (
            <div 
              key={index}
              className="bg-[#EFECE6] border border-[#111111]/10 rounded-3xl p-6 hover:border-[#990000]/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group backdrop-blur-xl"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#F7F4EF] border border-[#111111]/10 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  {pillar.icon}
                </div>
                <h4 className="text-xl font-serif italic font-bold text-[#111111] mb-2">
                  {pillar.title}
                </h4>
                <p className="text-xs text-[#111111]/70 font-light leading-relaxed">
                  {pillar.description}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-[#111111]/10 flex items-center justify-between text-[10px] uppercase tracking-widest text-[#111111]/50 font-medium">
                <span>Core Focus</span>
                <span className="text-[#990000] font-semibold group-hover:translate-x-1 transition-transform">Explore →</span>
              </div>
            </div>
          ))}
        </div>

        {/* Personal Statement Callout */}
        <div className="mt-16 bg-[#EFECE6] border border-[#111111]/10 text-[#111111] rounded-3xl p-8 md:p-12 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#990000]/5 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10 max-w-3xl">
            <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#990000] block mb-3 font-bold">
              Personal Philosophy
            </span>
            <blockquote className="text-xl md:text-2xl font-serif italic text-[#111111]/90 mb-6 leading-relaxed">
              "Whether I am studying biological systems in pre-medical class, perfecting the stroke of a Thuluth calligraphy script, or writing clean React code, my goal remains the same: to create work with purpose, elegance, and soul."
            </blockquote>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-[#990000] flex items-center justify-center font-bold text-[#F7F4EF] shadow-md">
                BF
              </div>
              <div>
                <h5 className="font-serif italic font-bold text-[#111111] text-lg">Bisma Fatima Meer</h5>
                <p className="text-xs text-[#111111]/60">Student • Artist • Developer based in Pakistan</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};


