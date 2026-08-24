import React from 'react';
import { Sparkles, BookOpen, Compass, CheckCircle2 } from 'lucide-react';
import { CURRENTLY_LEARNING_DATA } from '../data/portfolioData';

export const CurrentlyLearning: React.FC = () => {
  return (
    <section id="learning" className="py-24 bg-[#F7F4EF] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#990000]/10 text-[#990000] text-xs font-semibold tracking-[0.2em] uppercase border border-[#990000]/20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Continuous Curiosity</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-[#111111] tracking-tight">
            Currently Learning
          </h2>
          <p className="text-[#111111]/70 text-base sm:text-lg font-light leading-relaxed">
            Growth never stops. Here are the subjects, skills, and advanced techniques I am actively studying and developing right now.
          </p>
        </div>

        {/* Learning Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {CURRENTLY_LEARNING_DATA.map((item) => (
            <div 
              key={item.id}
              className="bg-[#EFECE6] border border-[#111111]/10 rounded-3xl p-7 shadow-xl hover:shadow-2xl hover:border-[#990000]/50 transition-all duration-300 flex flex-col justify-between group backdrop-blur-xl"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 text-[10px] font-mono uppercase tracking-widest rounded-full bg-[#990000]/10 text-[#990000] border border-[#990000]/20 font-bold">
                    {item.category}
                  </span>
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#990000] font-mono">
                    <Compass className="w-4 h-4 animate-spin" style={{ animationDuration: '8s' }} />
                    <span>{item.progress}%</span>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="w-full h-1.5 bg-[#111111]/10 rounded-full overflow-hidden mb-5">
                  <div 
                    className="h-full bg-[#990000] rounded-full transition-all duration-1000"
                    style={{ width: `${item.progress}%` }}
                  />
                </div>

                <h3 className="text-xl font-serif italic font-bold text-[#111111] mb-3 group-hover:text-[#990000] transition-colors">
                  {item.title}
                </h3>

                <p className="text-[#111111]/70 text-xs sm:text-sm font-light leading-relaxed mb-6">
                  {item.description}
                </p>

                <div className="space-y-2 mb-6">
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#111111]/50 block mb-2 font-bold">
                    Key Topics Covered
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {item.keyTopics.map((topic, index) => (
                      <span 
                        key={index}
                        className="px-2.5 py-1 text-[10px] font-mono uppercase tracking-widest bg-[#F7F4EF] text-[#111111]/80 rounded-lg border border-[#111111]/10 flex items-center gap-1.5"
                      >
                        <CheckCircle2 className="w-3 h-3 text-[#990000]" /> {topic}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#111111]/10 flex items-center justify-between text-[10px] uppercase tracking-widest text-[#111111]/50 font-medium">
                <span>Status</span>
                <span className="text-[#990000] font-semibold">Active Study</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

