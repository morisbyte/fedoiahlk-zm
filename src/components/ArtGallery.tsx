import React, { useState } from 'react';
import { Sparkles, Eye, Calendar, Layers, Star } from 'lucide-react';
import { Artwork } from '../types';
import { ARTWORKS_DATA } from '../data/portfolioData';
import { LightboxModal } from './LightboxModal';

export const ArtGallery: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeArtwork, setActiveArtwork] = useState<Artwork | null>(null);

  const categories = ['All', 'Arabic Calligraphy', 'Paintings', 'Portrait Art', 'Sketching', 'Jewellery Art', 'Creative Experiments'];

  const filteredArtworks = selectedCategory === 'All'
    ? ARTWORKS_DATA
    : ARTWORKS_DATA.filter(art => art.category === selectedCategory);

  const featuredArtworks = ARTWORKS_DATA.filter(art => art.featured);

  return (
    <section id="art" className="py-24 bg-[#F7F4EF] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#990000]/10 text-[#990000] text-xs font-semibold tracking-[0.2em] uppercase border border-[#990000]/20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Creative Expression</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-[#111111] tracking-tight">
            Art, Sketching & Jewellery Gallery
          </h2>
          <p className="text-[#111111]/70 text-base sm:text-lg font-light leading-relaxed">
            Exploring traditional canvases, fine sketching, jewellery design, sacred geometry, and classical Arabic scripts with meticulous devotion.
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

        {/* Featured Showcase Highlight */}
        {selectedCategory === 'All' && (
          <div className="mb-16">
            <div className="flex items-center gap-2 mb-6">
              <Star className="w-5 h-5 text-[#990000] fill-[#990000]" />
              <h3 className="text-2xl font-serif italic font-bold text-[#111111]">Featured Masterpieces</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredArtworks.map((art) => (
                <div 
                  key={`feat-${art.id}`}
                  onClick={() => setActiveArtwork(art)}
                  className="group bg-[#EFECE6] border border-[#111111]/10 rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl hover:border-[#990000]/50 transition-all duration-500 cursor-pointer flex flex-col justify-between backdrop-blur-xl"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#EFECE6]">
                    <img 
                      src={art.image} 
                      alt={art.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-95 group-hover:opacity-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                      <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#F7F4EF] backdrop-blur-md text-[#111111] text-xs font-bold shadow-lg">
                        <Eye className="w-4 h-4 text-[#111111]" /> View Masterpiece
                      </span>
                    </div>
                    <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-[#111111]/70 backdrop-blur-md text-[#F7F4EF] text-xs font-medium border border-white/10">
                      {art.year}
                    </span>
                  </div>

                  <div className="p-6 flex flex-col justify-between flex-grow">
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#990000] block mb-1">
                        {art.category}
                      </span>
                      <h4 className="text-xl font-serif font-bold text-[#111111] mb-2 group-hover:text-[#990000] transition-colors">
                        {art.title}
                      </h4>
                      <p className="text-[#111111]/70 text-xs line-clamp-2 font-light leading-relaxed">
                        {art.description}
                      </p>
                    </div>

                    <div className="pt-4 mt-4 border-t border-[#111111]/10 flex items-center justify-between text-xs text-[#111111]/60">
                      <span className="truncate max-w-[200px]">{art.medium}</span>
                      <span className="font-semibold text-[#990000]">Explore →</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Main Gallery Grid */}
        <div className="mt-8">
          <h3 className="text-2xl font-serif italic font-bold text-[#111111] mb-6">
            {selectedCategory === 'All' ? 'Complete Collection' : `${selectedCategory} Collection`}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredArtworks.map((art) => (
              <div 
                key={art.id}
                onClick={() => setActiveArtwork(art)}
                className="group bg-[#EFECE6] border border-[#111111]/10 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:border-[#990000]/50 transition-all duration-300 cursor-pointer flex flex-col backdrop-blur-xl"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#EFECE6]">
                  <img 
                    src={art.image} 
                    alt={art.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-95 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="px-4 py-2 rounded-xl bg-[#F7F4EF] backdrop-blur-sm text-[#111111] text-xs font-bold shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform">
                      Inspect Artwork
                    </span>
                  </div>
                  <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#111111]/70 backdrop-blur-md text-[#F7F4EF] text-[10px] font-medium border border-white/10">
                    {art.year}
                  </span>
                </div>

                <div className="p-6 flex flex-col justify-between flex-grow">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#990000] block mb-1">
                      {art.category}
                    </span>
                    <h4 className="text-lg font-serif font-bold text-[#111111] mb-2">
                      {art.title}
                    </h4>
                    <p className="text-[#111111]/70 text-xs line-clamp-2 font-light leading-relaxed">
                      {art.description}
                    </p>
                  </div>

                  <div className="pt-4 mt-4 border-t border-[#111111]/10 flex items-center justify-between text-xs text-[#111111]/60">
                    <span className="truncate max-w-[200px]">{art.medium}</span>
                    <span className="text-[#990000] font-medium">View</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Lightbox Modal */}
      <LightboxModal artwork={activeArtwork} onClose={() => setActiveArtwork(null)} />
    </section>
  );
};

