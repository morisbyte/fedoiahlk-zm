import React from 'react';
import { ExternalLink, X } from 'lucide-react';

interface RedirectModalProps {
  project: { link: string, title: string } | null;
  onClose: () => void;
}

export const RedirectModal: React.FC<RedirectModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 backdrop-blur-md p-4 animate-fadeIn">
      <div className="max-w-md w-full bg-[#F7F4EF] border border-[#111111]/10 rounded-3xl p-8 shadow-2xl text-center">
        <button onClick={onClose} className="absolute top-4 right-4 p-2 text-[#111111]/50 hover:text-[#990000]">
          <X className="w-5 h-5" />
        </button>
        <h3 className="text-xl font-serif font-bold text-[#111111] mb-2">Redirecting to project</h3>
        <p className="text-[#111111]/70 mb-8">
          You are about to visit <strong>{project.title}</strong>. This project was crafted with passion by <strong>Bisma Meer</strong>.
        </p>
        <div className="flex gap-3 justify-center">
          <button 
            onClick={onClose} 
            className="px-6 py-2.5 rounded-xl bg-[#EFECE6] text-[#111111] font-bold text-xs uppercase tracking-widest hover:bg-[#111111]/10 transition-colors"
          >
            Cancel
          </button>
          <a 
            href={project.link} 
            target="_blank" 
            rel="noopener noreferrer" 
            onClick={onClose} 
            className="px-6 py-2.5 rounded-xl bg-[#990000] text-[#F7F4EF] font-bold text-xs uppercase tracking-widest flex items-center gap-2 hover:bg-[#111111] transition-colors"
          >
            Continue <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
};
