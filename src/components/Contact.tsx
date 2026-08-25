import React, { useState } from 'react';
import { Sparkles, Mail, Instagram, Linkedin, Github, Send, CheckCircle2, MessageSquare, MapPin, Globe, Phone, Twitter } from 'lucide-react';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
    }, 1000);
  };

  return (
    <section id="contact" className="py-24 bg-[#F7F4EF] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#990000]/10 text-[#990000] text-xs font-semibold tracking-[0.2em] uppercase border border-[#990000]/20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Get In Touch</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-[#111111] tracking-tight">
            Let's Create Something Meaningful.
          </h2>
          <p className="text-[#111111]/70 text-base sm:text-lg font-light leading-relaxed">
            Have a project in mind, art commission inquiry, or want to connect about technology and creative learning? Drop me a message!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Info & Socials */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-[#EFECE6] border border-[#111111]/10 rounded-3xl p-8 shadow-xl space-y-6 backdrop-blur-xl">
              <h3 className="text-2xl font-serif italic font-bold text-[#111111]">
                Contact Information
              </h3>
              <p className="text-[#111111]/70 text-xs sm:text-sm font-light leading-relaxed">
                I am always excited to connect with fellow creators, mentors, students, and technology enthusiasts from around the world.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-center gap-4 p-4 rounded-2xl bg-[#F7F4EF] border border-[#111111]/10">
                  <div className="p-3 rounded-xl bg-[#990000]/10 text-[#990000]">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#111111]/50 block">Email Address</span>
                    <a href="mailto:morrisbyte0786@gmail.com" className="text-xs sm:text-sm font-semibold text-[#111111] hover:text-[#990000] transition-colors font-mono">
                      morrisbyte0786@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 rounded-2xl bg-[#F7F4EF] border border-[#111111]/10">
                  <div className="p-3 rounded-xl bg-[#990000]/10 text-[#990000]">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#111111]/50 block">Phone Number</span>
                    <a href="tel:03076868004" className="text-xs sm:text-sm font-semibold text-[#111111] hover:text-[#990000] transition-colors font-mono">
                      03076868004
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 rounded-2xl bg-[#F7F4EF] border border-[#111111]/10">
                  <div className="p-3 rounded-xl bg-[#990000]/10 text-[#990000]">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#111111]/50 block">Based In</span>
                    <span className="text-xs sm:text-sm font-semibold text-[#111111]">
                      Pakistan
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 rounded-2xl bg-[#F7F4EF] border border-[#111111]/10">
                  <div className="p-3 rounded-xl bg-[#990000]/10 text-[#990000]">
                    <Globe className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#111111]/50 block">Global Status</span>
                    <span className="text-xs sm:text-sm font-semibold text-[#111111]">
                      Open for Collaborations & Art Commissions
                    </span>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="pt-6 border-t border-[#111111]/10">
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#111111]/50 block mb-4">
                  Social Profiles
                </span>
                <div className="flex items-center gap-3">
                  <a 
                    href="https://instagram.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-[#F7F4EF] border border-[#111111]/10 text-[#111111]/70 hover:bg-[#990000] hover:text-[#F7F4EF] hover:border-[#990000] transition-all"
                    aria-label="Instagram"
                  >
                    <Instagram className="w-5 h-5" />
                  </a>
                  <a 
                    href="https://twitter.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-[#F7F4EF] border border-[#111111]/10 text-[#111111]/70 hover:bg-[#990000] hover:text-[#F7F4EF] hover:border-[#990000] transition-all"
                    aria-label="Twitter"
                  >
                    <Twitter className="w-5 h-5" />
                  </a>
                  <a 
                    href="https://tiktok.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-[#F7F4EF] border border-[#111111]/10 text-[#111111]/70 hover:bg-[#990000] hover:text-[#F7F4EF] hover:border-[#990000] transition-all"
                    aria-label="TikTok"
                  >
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.78 0 2.89 2.89 0 0 1 2.89-2.89H13v3.45a2.89 2.89 0 0 1-5.78 0 2.89 2.89 0 0 1 2.89-2.89H13v3.45a6.34 6.34 0 0 0-6.34-6.34z"></path></svg>
                  </a>
                  <a 
                    href="https://linkedin.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-[#F7F4EF] border border-[#111111]/10 text-[#111111]/70 hover:bg-[#990000] hover:text-[#F7F4EF] hover:border-[#990000] transition-all"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                  <a 
                    href="https://github.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-[#F7F4EF] border border-[#111111]/10 text-[#111111]/70 hover:bg-[#990000] hover:text-[#F7F4EF] hover:border-[#990000] transition-all"
                    aria-label="GitHub"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                  <a 
                    href="mailto:bisma.fatima.meer@example.com"
                    className="p-3 rounded-xl bg-[#F7F4EF] border border-[#111111]/10 text-[#111111]/70 hover:bg-[#990000] hover:text-[#F7F4EF] hover:border-[#990000] transition-all"
                    aria-label="Email"
                  >
                    <Mail className="w-5 h-5" />
                  </a>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#EFECE6] border border-[#111111]/10 rounded-3xl p-8 sm:p-10 shadow-xl backdrop-blur-xl">
              <div className="flex items-center gap-2 mb-6">
                <MessageSquare className="w-5 h-5 text-[#990000]" />
                <h3 className="text-2xl font-serif italic font-bold text-[#111111]">Send a Message</h3>
              </div>

              {submitted ? (
                <div className="bg-emerald-50 border border-emerald-500/30 rounded-2xl p-8 text-center space-y-4 animate-fadeIn">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-700 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h4 className="text-xl font-serif italic font-bold text-emerald-900">Message Received Successfully!</h4>
                  <p className="text-emerald-700/80 text-xs sm:text-sm max-w-md mx-auto font-light">
                    Thank you for reaching out to Bisma. Your message has been sent successfully and will be answered soon.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-2.5 rounded-xl bg-[#990000] text-[#F7F4EF] text-xs uppercase tracking-widest font-bold shadow-md hover:bg-[#111111] transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-[0.2em] text-[#111111]/60 mb-2">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Sarah Ahmed"
                      className="w-full px-4 py-3.5 rounded-xl bg-[#F7F4EF] border border-[#111111]/10 text-[#111111] placeholder-[#111111]/30 text-xs sm:text-sm focus:outline-none focus:border-[#990000] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-[0.2em] text-[#111111]/60 mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. sarah@example.com"
                      className="w-full px-4 py-3.5 rounded-xl bg-[#F7F4EF] border border-[#111111]/10 text-[#111111] placeholder-[#111111]/30 text-xs sm:text-sm focus:outline-none focus:border-[#990000] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-[0.2em] text-[#111111]/60 mb-2">
                      Message
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Write your message, commission inquiry, or feedback here..."
                      className="w-full px-4 py-3.5 rounded-xl bg-[#F7F4EF] border border-[#111111]/10 text-[#111111] placeholder-[#111111]/30 text-xs sm:text-sm focus:outline-none focus:border-[#990000] transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 rounded-xl bg-[#990000] text-[#F7F4EF] text-xs uppercase tracking-widest font-bold shadow-lg hover:bg-[#111111] transition-all cursor-pointer flex items-center justify-center gap-2 group"
                  >
                    {loading ? (
                      <span>Sending Message...</span>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="mt-24 pt-10 border-t border-[#111111]/10 flex flex-col md:flex-row items-center justify-between text-xs text-[#111111]/50 gap-4">
          <div className="flex items-center gap-2">
            <span className="font-serif italic font-bold text-[#111111] text-sm">Bisma Fatima Meer</span>
            <span>•</span>
            <span>Portfolio & Digital Showcase 2026</span>
          </div>
          <p className="font-light">
            Designed with precision & creativity. All rights reserved.
          </p>
        </div>

      </div>
    </section>
  );
};

