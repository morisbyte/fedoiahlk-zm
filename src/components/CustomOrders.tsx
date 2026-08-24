import React, { useState } from 'react';
import { Sparkles, ShoppingBag, Send, CheckCircle2, Phone, Mail, Palette, Cake, MessageSquare } from 'lucide-react';

export const CustomOrders: React.FC = () => {
  const [orderType, setOrderType] = useState<'painting' | 'calligraphy' | 'portrait' | 'baking'>('painting');
  const [formData, setFormData] = useState({
    name: '',
    phone: '03076868004',
    email: 'morrisbyte0786@gmail.com',
    details: '',
    budget: 'Standard',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.details) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setFormData({
        name: '',
        phone: '03076868004',
        email: 'morrisbyte0786@gmail.com',
        details: '',
        budget: 'Standard',
      });
    }, 1200);
  };

  return (
    <section id="orders" className="py-24 bg-[#EFECE6] relative overflow-hidden border-t border-b border-[#111111]/10">
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#990000]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#990000]/10 text-[#990000] text-xs font-semibold tracking-[0.2em] uppercase border border-[#990000]/20">
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Order Now & Commissions</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-[#111111] tracking-tight">
            Customized Paintings & Artisanal Baking
          </h2>
          <p className="text-[#111111]/70 text-base sm:text-lg font-light leading-relaxed">
            Commission a custom artwork, portrait, Arabic calligraphy script, or order delicious artisanal baked goods crafted with precision and passion.
          </p>

          {/* Direct Quick Contact Pills */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <a 
              href="tel:03076868004"
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#F7F4EF] border border-[#111111]/10 text-[#111111] text-xs font-semibold hover:bg-[#990000] hover:text-[#F7F4EF] hover:border-[#990000] transition-all shadow-xs"
            >
              <Phone className="w-4 h-4 text-[#990000]" />
              <span>Call / WhatsApp: 03076868004</span>
            </a>
            <a 
              href="mailto:morrisbyte0786@gmail.com"
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#F7F4EF] border border-[#111111]/10 text-[#111111] text-xs font-semibold hover:bg-[#990000] hover:text-[#F7F4EF] hover:border-[#990000] transition-all shadow-xs"
            >
              <Mail className="w-4 h-4 text-[#990000]" />
              <span>morrisbyte0786@gmail.com</span>
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-5xl mx-auto">
          
          {/* Order Categories Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#F7F4EF] border border-[#111111]/10 rounded-3xl p-8 shadow-xl space-y-6">
              <h3 className="text-2xl font-serif italic font-bold text-[#111111]">
                Available Services
              </h3>
              <p className="text-[#111111]/70 text-xs sm:text-sm font-light leading-relaxed">
                Choose your desired category below and fill out the inquiry form to discuss dimensions, flavor profiles, or specific concepts.
              </p>

              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() => setOrderType('painting')}
                  className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center justify-between cursor-pointer ${
                    orderType === 'painting'
                      ? 'bg-[#990000] text-[#F7F4EF] border-[#990000] shadow-md'
                      : 'bg-[#EFECE6] text-[#111111] border-[#111111]/10 hover:bg-[#111111]/5'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Palette className="w-5 h-5" />
                    <div>
                      <h4 className="font-serif font-bold text-sm">Custom Paintings</h4>
                      <p className={`text-xs ${orderType === 'painting' ? 'text-white/80' : 'text-[#111111]/60'}`}>
                        Acrylic, oil, and watercolor canvases
                      </p>
                    </div>
                  </div>
                  <span className="text-xs uppercase font-mono tracking-wider">Select</span>
                </button>

                <button
                  type="button"
                  onClick={() => setOrderType('calligraphy')}
                  className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center justify-between cursor-pointer ${
                    orderType === 'calligraphy'
                      ? 'bg-[#990000] text-[#F7F4EF] border-[#990000] shadow-md'
                      : 'bg-[#EFECE6] text-[#111111] border-[#111111]/10 hover:bg-[#111111]/5'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Sparkles className="w-5 h-5" />
                    <div>
                      <h4 className="font-serif font-bold text-sm">Arabic Calligraphy</h4>
                      <p className={`text-xs ${orderType === 'calligraphy' ? 'text-white/80' : 'text-[#111111]/60'}`}>
                        Thuluth, Diwani script artworks
                      </p>
                    </div>
                  </div>
                  <span className="text-xs uppercase font-mono tracking-wider">Select</span>
                </button>

                <button
                  type="button"
                  onClick={() => setOrderType('portrait')}
                  className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center justify-between cursor-pointer ${
                    orderType === 'portrait'
                      ? 'bg-[#990000] text-[#F7F4EF] border-[#990000] shadow-md'
                      : 'bg-[#EFECE6] text-[#111111] border-[#111111]/10 hover:bg-[#111111]/5'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <MessageSquare className="w-5 h-5" />
                    <div>
                      <h4 className="font-serif font-bold text-sm">Portrait Sketches</h4>
                      <p className={`text-xs ${orderType === 'portrait' ? 'text-white/80' : 'text-[#111111]/60'}`}>
                        Graphite & charcoal portraits
                      </p>
                    </div>
                  </div>
                  <span className="text-xs uppercase font-mono tracking-wider">Select</span>
                </button>

                <button
                  type="button"
                  onClick={() => setOrderType('baking')}
                  className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center justify-between cursor-pointer ${
                    orderType === 'baking'
                      ? 'bg-[#990000] text-[#F7F4EF] border-[#990000] shadow-md'
                      : 'bg-[#EFECE6] text-[#111111] border-[#111111]/10 hover:bg-[#111111]/5'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Cake className="w-5 h-5" />
                    <div>
                      <h4 className="font-serif font-bold text-sm">Artisanal Baking</h4>
                      <p className={`text-xs ${orderType === 'baking' ? 'text-white/80' : 'text-[#111111]/60'}`}>
                        Custom cakes, pastries & treats
                      </p>
                    </div>
                  </div>
                  <span className="text-xs uppercase font-mono tracking-wider">Select</span>
                </button>
              </div>

              <div className="p-4 rounded-2xl bg-[#EFECE6] border border-[#111111]/10 text-xs text-[#111111]/70 leading-relaxed font-light">
                <strong className="text-[#111111] block mb-1 font-semibold">Direct Inquiry Note:</strong>
                Orders can also be placed directly by calling <span className="font-mono font-bold text-[#990000]">03076868004</span> or emailing <span className="font-mono font-bold text-[#990000]">morrisbyte0786@gmail.com</span>.
              </div>
            </div>
          </div>

          {/* Order Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#F7F4EF] border border-[#111111]/10 rounded-3xl p-8 sm:p-10 shadow-xl">
              <div className="flex items-center gap-2 mb-6">
                <ShoppingBag className="w-5 h-5 text-[#990000]" />
                <h3 className="text-2xl font-serif italic font-bold text-[#111111]">
                  Place Order for {orderType === 'painting' ? 'Custom Painting' : orderType === 'calligraphy' ? 'Arabic Calligraphy' : orderType === 'portrait' ? 'Portrait Sketch' : 'Artisanal Baking'}
                </h3>
              </div>

              {submitted ? (
                <div className="bg-emerald-50 border border-emerald-500/30 rounded-2xl p-8 text-center space-y-4 animate-fadeIn">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-700 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h4 className="text-xl font-serif italic font-bold text-emerald-900">Order Inquiry Received!</h4>
                  <p className="text-emerald-700/80 text-xs sm:text-sm max-w-md mx-auto font-light">
                    Thank you! Your order inquiry has been successfully logged. Bisma will contact you via phone (<span className="font-mono font-bold">03076868004</span>) or email soon.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-2.5 rounded-xl bg-[#990000] text-[#F7F4EF] text-xs uppercase tracking-widest font-bold shadow-md hover:bg-[#111111] transition-colors cursor-pointer"
                  >
                    Place Another Order
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-[0.2em] text-[#111111]/60 mb-2 font-bold">
                      Your Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Fatima Zahra"
                      className="w-full px-4 py-3.5 rounded-xl bg-[#EFECE6] border border-[#111111]/10 text-[#111111] placeholder-[#111111]/30 text-xs sm:text-sm focus:outline-none focus:border-[#990000] transition-colors"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-mono uppercase tracking-[0.2em] text-[#111111]/60 mb-2 font-bold">
                        Phone Number
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="03076868004"
                        className="w-full px-4 py-3.5 rounded-xl bg-[#EFECE6] border border-[#111111]/10 text-[#111111] placeholder-[#111111]/30 text-xs sm:text-sm focus:outline-none focus:border-[#990000] transition-colors font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono uppercase tracking-[0.2em] text-[#111111]/60 mb-2 font-bold">
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="morrisbyte0786@gmail.com"
                        className="w-full px-4 py-3.5 rounded-xl bg-[#EFECE6] border border-[#111111]/10 text-[#111111] placeholder-[#111111]/30 text-xs sm:text-sm focus:outline-none focus:border-[#990000] transition-colors font-mono"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-[0.2em] text-[#111111]/60 mb-2 font-bold">
                      Order Requirements & Details
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={formData.details}
                      onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                      placeholder={
                        orderType === 'baking'
                          ? 'Describe the cake flavor, size, theme, or delivery date needed...'
                          : 'Describe canvas size, color theme, subject, or specific verse/quote for calligraphy...'
                      }
                      className="w-full px-4 py-3.5 rounded-xl bg-[#EFECE6] border border-[#111111]/10 text-[#111111] placeholder-[#111111]/30 text-xs sm:text-sm focus:outline-none focus:border-[#990000] transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 rounded-xl bg-[#990000] text-[#F7F4EF] text-xs uppercase tracking-widest font-bold shadow-lg hover:bg-[#111111] transition-all cursor-pointer flex items-center justify-center gap-2 group"
                  >
                    {loading ? (
                      <span>Submitting Order...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        <span>Submit Order Inquiry (03076868004)</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
