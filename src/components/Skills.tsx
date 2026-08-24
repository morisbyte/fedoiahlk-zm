import React, { useState } from 'react';
import { Palette, Code, Briefcase, Sparkles, CheckCircle2, Feather, Globe, Shield, Cpu, ShoppingBag, Megaphone, Cake } from 'lucide-react';

export const Skills: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'creative' | 'tech' | 'business'>('all');

  const skillCategories = [
    {
      id: 'creative',
      name: 'Creative Arts & Culinary',
      icon: <Palette className="w-5 h-5 text-[#990000]" />,
      description: 'Traditional and digital artistic expression alongside artisanal baking craft.',
      skills: [
        { name: 'Traditional Art', desc: 'Acrylics, charcoal, and watercolor portraiture & landscapes', icon: <Palette className="w-4 h-4 text-[#990000]" /> },
        { name: 'Sketching', desc: 'Precision graphite, charcoal, and botanical fine-line sketching', icon: <Sparkles className="w-4 h-4 text-[#990000]" /> },
        { name: 'Jewellery Design', desc: 'Handcrafted miniature wirework concepts and original ornament sketches', icon: <Sparkles className="w-4 h-4 text-[#990000]" /> },
        { name: 'Arabic Calligraphy', desc: 'Classical Thuluth, Diwani scripts, and modern fusion', icon: <Feather className="w-4 h-4 text-[#990000]" /> },
        { name: 'Artisanal Baking', desc: 'Custom cakes, pastries, frosting artistry, and gourmet treats', icon: <Cake className="w-4 h-4 text-[#990000]" /> },
        { name: 'Digital Art & Graphics', desc: 'Visual branding, typography pairing, and layout harmony', icon: <Sparkles className="w-4 h-4 text-[#990000]" /> },
      ]
    },
    {
      id: 'tech',
      name: 'Technology',
      icon: <Code className="w-5 h-5 text-[#990000]" />,
      description: 'Building modern web applications and exploring digital tools and secure foundations.',
      skills: [
        { name: 'Web Development', desc: 'HTML5, CSS3, JavaScript (ES6+), React, and Tailwind CSS', icon: <Globe className="w-4 h-4 text-[#990000]" /> },
        { name: 'Programming', desc: 'Python, TypeScript, and foundational computer science logic', icon: <Code className="w-4 h-4 text-[#990000]" /> },
        { name: 'Ethical Hacking', desc: 'Foundational cybersecurity awareness, defensive coding & labs', icon: <Shield className="w-4 h-4 text-emerald-600" /> },
        { name: 'AI Tools', desc: 'Prompt engineering, LLM collaboration, and AI-assisted workflows', icon: <Cpu className="w-4 h-4 text-[#990000]" /> },
      ]
    },
    {
      id: 'business',
      name: 'Digital Business',
      icon: <Briefcase className="w-5 h-5 text-[#990000]" />,
      description: 'Understanding online commerce principles, advertising strategies, and audience reach.',
      skills: [
        { name: 'E-Commerce', desc: 'Online store concepts, product presentation, and checkout flow UX', icon: <ShoppingBag className="w-4 h-4 text-[#990000]" /> },
        { name: 'Meta Ads', desc: 'Ad campaign planning, audience segmentation, and creative testing', icon: <Megaphone className="w-4 h-4 text-[#990000]" /> },
        { name: 'Digital Marketing', desc: 'Brand storytelling, social media strategy, and conversion funnels', icon: <Sparkles className="w-4 h-4 text-[#990000]" /> },
        { name: 'Freelancing', desc: 'Client communication, project management, and remote collaboration', icon: <Briefcase className="w-4 h-4 text-[#990000]" /> },
      ]
    },
  ];

  const filteredCategories = activeTab === 'all' 
    ? skillCategories 
    : skillCategories.filter(cat => cat.id === activeTab);

  return (
    <section id="skills" className="py-24 bg-[#F7F4EF] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#990000]/10 text-[#990000] text-xs font-semibold tracking-[0.2em] uppercase border border-[#990000]/20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Expertise & Toolkit</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-[#111111] tracking-tight">
            My Skills & Capabilities
          </h2>
          <p className="text-[#111111]/70 text-base sm:text-lg font-light leading-relaxed">
            A diverse intersection of traditional artistic discipline, modern web development, and digital business acumen.
          </p>

          {/* Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-6">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-5 py-2.5 rounded-xl text-xs uppercase tracking-widest font-bold transition-all cursor-pointer ${
                activeTab === 'all' 
                  ? 'bg-[#990000] text-[#F7F4EF] shadow-md' 
                  : 'bg-[#EFECE6] text-[#111111]/70 border border-[#111111]/10 hover:bg-[#111111]/5'
              }`}
            >
              All Skills
            </button>
            <button
              onClick={() => setActiveTab('creative')}
              className={`px-5 py-2.5 rounded-xl text-xs uppercase tracking-widest font-bold transition-all cursor-pointer ${
                activeTab === 'creative' 
                  ? 'bg-[#990000] text-[#F7F4EF] shadow-md' 
                  : 'bg-[#EFECE6] text-[#111111]/70 border border-[#111111]/10 hover:bg-[#111111]/5'
              }`}
            >
              Creative
            </button>
            <button
              onClick={() => setActiveTab('tech')}
              className={`px-5 py-2.5 rounded-xl text-xs uppercase tracking-widest font-bold transition-all cursor-pointer ${
                activeTab === 'tech' 
                  ? 'bg-[#990000] text-[#F7F4EF] shadow-md' 
                  : 'bg-[#EFECE6] text-[#111111]/70 border border-[#111111]/10 hover:bg-[#111111]/5'
              }`}
            >
              Technology
            </button>
            <button
              onClick={() => setActiveTab('business')}
              className={`px-5 py-2.5 rounded-xl text-xs uppercase tracking-widest font-bold transition-all cursor-pointer ${
                activeTab === 'business' 
                  ? 'bg-[#990000] text-[#F7F4EF] shadow-md' 
                  : 'bg-[#EFECE6] text-[#111111]/70 border border-[#111111]/10 hover:bg-[#111111]/5'
              }`}
            >
              Digital Business
            </button>
          </div>
        </div>

        {/* Categories & Skill Cards Grid */}
        <div className="space-y-12">
          {filteredCategories.map((category) => (
            <div key={category.id} className="bg-[#EFECE6] border border-[#111111]/10 rounded-3xl p-6 md:p-10 backdrop-blur-xl shadow-xl">
              <div className="flex items-center gap-3.5 mb-8 pb-6 border-b border-[#111111]/10">
                <div className="p-3.5 rounded-2xl bg-[#F7F4EF] border border-[#111111]/10 shadow-xs">
                  {category.icon}
                </div>
                <div>
                  <h3 className="text-2xl font-serif italic font-bold text-[#111111]">{category.name}</h3>
                  <p className="text-xs sm:text-sm text-[#111111]/60 font-light">{category.description}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.skills.map((skill, index) => (
                  <div 
                    key={index}
                    className="bg-[#F7F4EF] border border-[#111111]/10 rounded-2xl p-5 hover:border-[#990000]/50 hover:shadow-lg transition-all duration-300 flex items-start gap-4 group backdrop-blur-sm"
                  >
                    <div className="p-3 rounded-xl bg-[#EFECE6] border border-[#111111]/10 group-hover:scale-110 transition-transform shrink-0 mt-0.5">
                      {skill.icon}
                    </div>
                    <div>
                      <h4 className="font-serif italic font-bold text-[#111111] text-base mb-1 group-hover:text-[#990000] transition-colors">
                        {skill.name}
                      </h4>
                      <p className="text-xs text-[#111111]/60 font-light leading-relaxed">
                        {skill.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};


