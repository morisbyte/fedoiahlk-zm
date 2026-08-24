import React from 'react';
import { MessageSquare, Star, Quote, CheckCircle2 } from 'lucide-react';
import { TESTIMONIALS_DATA } from '../data/portfolioData';

export const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-24 bg-[#EFECE6] relative overflow-hidden border-t border-b border-[#111111]/15">
      {/* Background decorative glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#990000]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#990000]/10 text-[#990000] text-xs font-semibold tracking-[0.2em] uppercase border border-[#990000]/20">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Social Proof & Reviews</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-[#111111] tracking-tight">
            Client Testimonials & Kind Words
          </h2>
          <p className="text-[#111111]/70 text-base sm:text-lg font-light leading-relaxed">
            Read heartfelt feedback from art collectors, calligraphy patrons, and baking enthusiasts who have experienced my custom creations.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {TESTIMONIALS_DATA.map((item) => (
            <div 
              key={item.id}
              className="bg-[#F7F4EF] border border-[#111111]/10 rounded-3xl p-8 shadow-xl hover:shadow-2xl hover:border-[#990000]/40 transition-all duration-300 flex flex-col justify-between relative group"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-1">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#990000] text-[#990000]" />
                    ))}
                  </div>
                  <span className="px-3 py-1 text-[10px] font-mono uppercase tracking-widest rounded-full bg-[#990000]/10 text-[#990000] border border-[#990000]/20 font-bold">
                    {item.purchaseType}
                  </span>
                </div>

                <div className="relative mb-6">
                  <Quote className="w-8 h-8 text-[#990000]/20 absolute -top-3 -left-2 pointer-events-none" />
                  <p className="text-[#111111]/80 text-sm sm:text-base font-light italic leading-relaxed pl-4 border-l-2 border-[#990000]/30">
                    "{item.review}"
                  </p>
                </div>
              </div>

              <div className="pt-6 border-t border-[#111111]/10 flex items-center justify-between">
                <div>
                  <h4 className="font-serif font-bold text-[#111111] text-base flex items-center gap-1.5">
                    {item.clientName}
                    <CheckCircle2 className="w-4 h-4 text-[#990000]" />
                  </h4>
                  <p className="text-xs text-[#111111]/60 font-mono tracking-wide">
                    {item.location} • {item.date}
                  </p>
                </div>
                <div className="w-10 h-10 rounded-full bg-[#990000]/10 text-[#990000] font-serif font-bold flex items-center justify-center text-sm border border-[#990000]/20">
                  {item.clientName.charAt(0)}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
