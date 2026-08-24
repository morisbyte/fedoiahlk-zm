import React, { useState } from 'react';
import { Sparkles, Code, ExternalLink, ShieldAlert, Layers } from 'lucide-react';
import { TechProject } from '../types';
import { TECH_PROJECTS_DATA } from '../data/portfolioData';
import { ProjectModal } from './ProjectModal';
import { RedirectModal } from './RedirectModal';

export const TechProjects: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeProject, setActiveProject] = useState<TechProject | null>(null);
  const [redirectTarget, setRedirectTarget] = useState<{ link: string, title: string } | null>(null);

  const categories = ['All', 'Web Development', 'E-Commerce', 'Meta Ads', 'Creative Technology', 'Cybersecurity Learning'];

  const filteredProjects = selectedCategory === 'All'
    ? TECH_PROJECTS_DATA
    : TECH_PROJECTS_DATA.filter(p => p.category === selectedCategory);

  return (
    <section id="projects" className="py-24 bg-[#F7F4EF] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#990000]/10 text-[#990000] text-xs font-semibold tracking-[0.2em] uppercase border border-[#990000]/20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Digital Innovation</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-[#111111] tracking-tight">
            Digital & Tech Projects
          </h2>
          <p className="text-[#111111]/70 text-base sm:text-lg font-light leading-relaxed">
            Web development, e-commerce concepts, digital marketing frameworks, and educational cybersecurity learning projects.
          </p>

          {/* Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-6">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs uppercase tracking-widest font-bold transition-all cursor-pointer ${
                  selectedCategory === cat 
                    ? 'bg-[#990000] text-[#F7F4EF] shadow-md' 
                    : 'bg-[#EFECE6] text-[#111111]/70 border border-[#111111]/10 hover:bg-[#111111]/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div 
              key={project.id}
              className="bg-[#EFECE6] border border-[#111111]/10 rounded-3xl p-7 shadow-xl hover:shadow-2xl hover:border-[#990000]/50 transition-all duration-300 flex flex-col justify-between group backdrop-blur-xl hover:-translate-y-2 hover:scale-[1.02]"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 text-[10px] font-mono uppercase tracking-widest rounded-full bg-[#990000]/10 text-[#990000] border border-[#990000]/20 font-bold">
                    {project.category}
                  </span>
                  {project.isEducational && (
                    <span className="flex items-center gap-1 px-2.5 py-1 text-[10px] font-mono uppercase tracking-widest rounded-full bg-amber-500/20 text-amber-800 border border-amber-500/30 font-bold">
                      <ShieldAlert className="w-3.5 h-3.5" /> Educational
                    </span>
                  )}
                </div>

                <h3 className="text-xl font-serif italic font-bold text-[#111111] mb-2 group-hover:text-[#990000] transition-colors">
                  {project.title}
                </h3>

                <p className="text-[#111111]/70 text-xs sm:text-sm font-light leading-relaxed mb-6 line-clamp-3">
                  {project.description}
                </p>

                <div className="mb-6">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech, index) => (
                      <span 
                        key={index}
                        className="px-2.5 py-1 text-[10px] font-mono uppercase tracking-widest bg-[#F7F4EF] text-[#111111]/80 rounded-lg border border-[#111111]/10"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-[#111111]/10 flex items-center justify-between">
                <button
                  onClick={() => setActiveProject(project)}
                  className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#990000] hover:text-[#111111] transition-colors cursor-pointer"
                >
                  <Layers className="w-4 h-4" /> View Details
                </button>
                {project.link && (
                  <button
                    onClick={() => setRedirectTarget({ link: project.link!, title: project.title })}
                    className="p-2 rounded-xl bg-[#F7F4EF] border border-[#111111]/10 text-[#111111]/70 hover:bg-[#990000] hover:text-[#F7F4EF] transition-colors"
                    aria-label="View live project"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Project Detail Modal */}
      <ProjectModal 
        project={activeProject} 
        onClose={() => setActiveProject(null)} 
        onRedirect={(link, title) => {
          setActiveProject(null);
          setRedirectTarget({ link, title });
        }}
      />
      <RedirectModal project={redirectTarget} onClose={() => setRedirectTarget(null)} />
    </section>
  );
};

