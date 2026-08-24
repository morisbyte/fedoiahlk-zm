import React from 'react';
import { X, ExternalLink, Github, CheckCircle2, ShieldAlert } from 'lucide-react';
import { TechProject } from '../types';

interface ProjectModalProps {
  project: TechProject | null;
  onClose: () => void;
  onRedirect: (link: string, title: string) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose, onRedirect }) => {
  if (!project) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md p-4 md:p-8 animate-fadeIn"
      onClick={onClose}
    >
      <div 
        className="relative max-w-2xl w-full bg-[#F7F4EF] border border-[#111111]/10 rounded-3xl overflow-hidden shadow-2xl p-6 md:p-8 text-[#111111] max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-[#EFECE6] text-[#111111]/70 hover:bg-[#990000] hover:text-[#F7F4EF] transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 mb-3">
          <span className="px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-full bg-[#990000]/10 text-[#990000] border border-[#990000]/20">
            {project.category}
          </span>
          {project.isEducational && (
            <span className="flex items-center gap-1 px-2.5 py-1 text-xs font-bold uppercase tracking-wider rounded-full bg-amber-500/20 text-amber-800 border border-amber-500/30">
              <ShieldAlert className="w-3.5 h-3.5" /> Educational / Legal Lab
            </span>
          )}
        </div>

        <h3 className="text-2xl md:text-3xl font-serif font-bold text-[#111111] mb-3">
          {project.title}
        </h3>

        <p className="text-[#111111]/70 text-base leading-relaxed mb-6 font-light">
          {project.description}
        </p>

        <div className="mb-6">
          <h4 className="text-xs font-semibold uppercase tracking-widest text-[#990000] mb-3">
            Key Highlights & Features
          </h4>
          <ul className="space-y-2">
            {project.highlights.map((highlight, index) => (
              <li key={index} className="flex items-start gap-2.5 text-sm text-[#111111]/80 font-light">
                <CheckCircle2 className="w-4 h-4 text-[#990000] mt-1 shrink-0" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mb-8">
          <h4 className="text-xs font-semibold uppercase tracking-widest text-[#990000] mb-3">
            Technologies & Tools
          </h4>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech, index) => (
              <span 
                key={index}
                className="px-3 py-1 text-xs font-mono uppercase tracking-widest bg-[#EFECE6] text-[#111111]/80 rounded-lg border border-[#111111]/10"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#111111]/10">
          {project.github && (
            <a 
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-widest rounded-xl bg-[#EFECE6] text-[#111111] hover:bg-[#111111] hover:text-[#F7F4EF] transition-colors"
            >
              <Github className="w-4 h-4" /> View Source
            </a>
          )}
          {project.link && (
            <button 
              onClick={() => onRedirect(project.link, project.title)}
              className="flex items-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-widest rounded-xl bg-[#990000] text-[#F7F4EF] hover:bg-[#111111] transition-colors shadow-lg"
            >
              <ExternalLink className="w-4 h-4" /> Live Preview
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

