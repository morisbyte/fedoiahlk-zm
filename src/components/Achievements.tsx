import React from 'react';
import { Sparkles, Award, Calendar, CheckCircle2, Trophy, BookOpen } from 'lucide-react';
import { ACHIEVEMENTS_DATA } from '../data/portfolioData';

export const Achievements: React.FC = () => {
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Art Exhibition': return <Award className="w-5 h-5 text-[#990000]" />;
      case 'Competition': return <Trophy className="w-5 h-5 text-[#990000]" />;
      case 'Academic': return <BookOpen className="w-5 h-5 text-[#990000]" />;
      case 'Certification': return <CheckCircle2 className="w-5 h-5 text-emerald-600" />;
      case 'Course': return <Sparkles className="w-5 h-5 text-[#990000]" />;
      default: return <Award className="w-5 h-5 text-[#990000]" />;
    }
  };

  return (
    <section id="achievements" className="py-24 bg-[#F7F4EF] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#990000]/10 text-[#990000] text-xs font-semibold tracking-[0.2em] uppercase border border-[#990000]/20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Milestones & Recognition</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-[#111111] tracking-tight">
            Achievements & Certificates
          </h2>
          <p className="text-[#111111]/70 text-base sm:text-lg font-light leading-relaxed">
            Honors, art exhibitions, academic excellence, and completed professional courses.
          </p>
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {ACHIEVEMENTS_DATA.map((item) => (
            <div 
              key={item.id}
              className="bg-[#EFECE6] border border-[#111111]/10 rounded-3xl p-7 shadow-xl hover:shadow-2xl hover:border-[#990000]/50 transition-all duration-300 flex flex-col justify-between group backdrop-blur-xl"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3.5 rounded-2xl bg-[#F7F4EF] border border-[#111111]/10 group-hover:scale-110 transition-transform">
                    {getCategoryIcon(item.category)}
                  </div>
                  <span className="px-3 py-1 text-[10px] font-mono uppercase tracking-widest rounded-full bg-[#990000]/10 text-[#990000] border border-[#990000]/20 font-bold">
                    {item.category}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-xs text-[#111111]/50 mb-2 font-mono">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{item.date}</span>
                </div>

                <h3 className="text-xl font-serif italic font-bold text-[#111111] mb-2 group-hover:text-[#990000] transition-colors">
                  {item.title}
                </h3>

                <h4 className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#990000] mb-3 font-bold">
                  {item.issuerOrOrganization}
                </h4>

                <p className="text-[#111111]/70 text-xs sm:text-sm font-light leading-relaxed mb-6">
                  {item.description}
                </p>
              </div>

              <div className="pt-4 border-t border-[#111111]/10 flex items-center justify-between text-[10px] uppercase tracking-widest text-[#111111]/50">
                <span>Verified Milestone</span>
                <span className="text-[#990000] font-semibold">Official Record</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

