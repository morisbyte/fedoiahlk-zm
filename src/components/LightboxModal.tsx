import React from 'react';
import { X, Calendar, Tag, Layers, Sparkles } from 'lucide-react';
import { Artwork } from '../types';

interface LightboxModalProps {
  artwork: Artwork | null;
  onClose: () => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({ artwork, onClose }) => {
  if (!artwork) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md p-4 md:p-8 animate-fadeIn"
      onClick={onClose}
    >
      <div 
        className="relative max-w-5xl w-full bg-[#F7F4EF] border border-[#111111]/10 rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh] text-[#111111]"
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-[#EFECE6] text-[#111111]/70 hover:bg-[#990000] hover:text-[#F7F4EF] transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="w-full md:w-3/5 bg-[#EFECE6] flex items-center justify-center p-6 overflow-hidden relative">
          <div className="absolute inset-0 bg-gradient-to-br from-[#990000]/10 to-transparent pointer-events-none" />
          <img 
            src={artwork.image} 
            alt={artwork.title} 
            className="max-h-[70vh] w-auto object-contain rounded-2xl shadow-xl border border-[#111111]/10 z-10"
          />
        </div>

        <div className="w-full md:w-2/5 p-6 md:p-8 flex flex-col justify-between text-[#111111] overflow-y-auto bg-[#F7F4EF]">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-full bg-[#990000]/10 text-[#990000] border border-[#990000]/20">
                {artwork.category}
              </span>
              <span className="flex items-center gap-1 text-xs text-[#111111]/60 font-mono">
                <Calendar className="w-3.5 h-3.5" /> {artwork.year}
              </span>
            </div>

            <h3 className="text-2xl font-serif font-bold text-[#111111] mb-4">
              {artwork.title}
            </h3>

            <p className="text-[#111111]/70 text-sm leading-relaxed mb-6 font-light">
              {artwork.description}
            </p>

            <div className="space-y-3 border-t border-[#111111]/10 pt-4">
              {artwork.medium && (
                <div className="flex items-start gap-2 text-xs text-[#111111]/70">
                  <Layers className="w-4 h-4 text-[#990000] mt-0.5 shrink-0" />
                  <div>
                    <strong className="text-[#111111]">Medium:</strong> {artwork.medium}
                  </div>
                </div>
              )}
              {artwork.dimensions && (
                <div className="flex items-start gap-2 text-xs text-[#111111]/70">
                  <Tag className="w-4 h-4 text-[#990000] mt-0.5 shrink-0" />
                  <div>
                    <strong className="text-[#111111]">Dimensions:</strong> {artwork.dimensions}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="mt-8 pt-4 border-t border-[#111111]/10 text-xs text-[#111111]/50 flex justify-between items-center font-serif italic">
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-[#990000]" /> Bisma Fatima Meer Collection
            </span>
            <span className="text-[#990000] font-semibold not-italic font-mono uppercase tracking-widest text-[10px]">Original Artwork</span>
          </div>
        </div>
      </div>
    </div>
  );
};
