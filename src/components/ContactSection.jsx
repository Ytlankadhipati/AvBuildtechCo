import React, { useState } from 'react';
import { Phone, MessageSquare, Mail, MapPin, Compass, Clock, Send, CheckCircle2 } from 'lucide-react';

export default function ContactSection({ onOpenQuoteModal }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    city: 'Lucknow',
    plotSize: '',
    serviceInterest: 'Turnkey Home Construction',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const msg = `*New Site Consultation Request*\n\n• Name: ${formData.name}\n• Phone: ${formData.phone}\n• City: ${formData.city}\n• Plot Size / Area: ${formData.plotSize || 'Not specified'}\n• Interest: ${formData.serviceInterest}\n• Message: ${formData.message || 'I would like to schedule an on-site structural engineer meeting.'}`;
    
    window.open(`https://wa.me/919450291020?text=${encodeURIComponent(msg)}`, '_blank');
    setSubmitted(true);
  };

  return (
    <section id="contact-section" className="relative py-24 bg-[#0A1420] border-t border-white/10 overflow-hidden">
      {/* Background glow */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#102540]/50 rounded-full blur-[160px] pointer-events-none" />

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="hud-tag mb-3">
            Direct Technical Desk & Office
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-white mb-4">
            Let’s Build Your <span className="text-gradient-gold">Dream Home</span>
          </h2>
          <p className="text-sm sm:text-base text-white/60 leading-relaxed">
            Speak directly with our senior civil engineers, book a site feasibility inspection, or visit our headquarters on IIM Road, Lucknow.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Col: Contact Information Cards & Direct Buttons */}
          <div className="lg:col-span-5 space-y-6">
            {/* Phone Card */}
            <div className="glass-card p-6 rounded-2xl border border-white/10 hover:border-[#C89B3C]/40 transition-all flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#102540] border border-[#C89B3C]/30 flex items-center justify-center text-[#C89B3C] shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <div className="text-xs uppercase font-mono tracking-wider text-white/50 mb-1">
                  Direct Line (Call)
                </div>
                <a
                  href="tel:+918808882417"
                  className="font-display font-bold text-xl text-white hover:text-[#C89B3C] transition-colors block"
                >
                  +91 88088 82417
                </a>
                <span className="text-xs text-white/50">Mon – Sat: 9:00 AM – 7:30 PM IST</span>
              </div>
            </div>

            {/* WhatsApp Card */}
            <div className="glass-card p-6 rounded-2xl border border-[#25D366]/30 bg-[#102540]/40 flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#25D366]/20 border border-[#25D366]/40 flex items-center justify-center text-[#25D366] shrink-0">
                <MessageSquare className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <div className="text-xs uppercase font-mono tracking-wider text-[#25D366] font-semibold mb-1">
                  Instant WhatsApp Connect
                </div>
                <a
                  href="https://wa.me/919450291020"
                  target="_blank"
                  rel="noreferrer"
                  className="font-display font-bold text-lg text-white hover:text-[#25D366] transition-colors block"
                >
                  +91 94502 91020
                </a>
                <span className="text-xs text-white/60">Share site photos, CAD plans & get live replies</span>
              </div>
            </div>

            {/* Email Card */}
            <div className="glass-card p-6 rounded-2xl border border-white/10 flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#102540] border border-[#C89B3C]/30 flex items-center justify-center text-[#C89B3C] shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <div className="text-xs uppercase font-mono tracking-wider text-white/50 mb-1">
                  Official Inquiries
                </div>
                <a
                  href="mailto:avbuildtechco@gmail.com"
                  className="font-display font-bold text-base text-white hover:text-[#C89B3C] transition-colors block"
                >
                  avbuildtechco@gmail.com
                </a>
                <span className="text-xs text-white/50">For BOQ tenders and institutional contracts</span>
              </div>
            </div>

            {/* Registered Address & Service Footprint */}
            <div className="glass-card p-6 rounded-2xl border border-white/10 space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#C89B3C] shrink-0 mt-1" />
                <div>
                  <h4 className="font-display font-bold text-sm text-white mb-1">
                    Corporate Office & Headquarters
                  </h4>
                  <p className="text-xs text-white/70 leading-relaxed">
                    Sadabahar Colony, Prabhand Nagar, IIM Road, Lucknow – 226013, Uttar Pradesh, India
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-white/10">
                <div className="text-xs uppercase font-mono tracking-wider text-[#C89B3C] font-semibold mb-2">
                  Service Area Footprint:
                </div>
                <div className="flex flex-wrap gap-2">
                  {['Lucknow', 'Barabanki', 'Sitapur', 'Hardoi'].map((city) => (
                    <span
                      key={city}
                      className="px-3 py-1 rounded-full bg-[#102540] border border-white/10 text-xs text-white/80 font-medium"
                    >
                      {city}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Col: Interactive Site Consultation & Inspection Form */}
          <div className="lg:col-span-7">
            <div className="glass-card p-8 rounded-3xl border border-[#C89B3C]/30 shadow-2xl relative">
              <div className="mb-6">
                <h3 className="font-display font-bold text-2xl text-white">
                  Schedule Free Site Consultation
                </h3>
                <p className="text-xs text-white/60 mt-1">
                  Our civil engineer will contact you within 24 hours to schedule a soil & plot assessment.
                </p>
              </div>

              {submitted ? (
                <div className="p-8 text-center space-y-4 bg-[#102540]/60 rounded-2xl border border-[#C89B3C]/40 animate-fadeIn">
                  <CheckCircle2 className="w-12 h-12 text-[#C89B3C] mx-auto" />
                  <h4 className="font-display font-bold text-xl text-white">
                    Consultation Request Initiated
                  </h4>
                  <p className="text-sm text-white/70 max-w-md mx-auto">
                    Your request details have been dispatched to our WhatsApp technical team. You can also call us directly at <strong>+91 88088 82417</strong>.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="btn-secondary-ghost text-xs py-2 px-6"
                  >
                    Submit Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs uppercase tracking-wider font-semibold text-white/80 mb-1.5">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Ramesh Chandra"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-[#0A1420] border border-white/10 rounded-xl px-4 py-3 text-xs sm:text-sm text-white placeholder-white/30 focus:outline-none focus:border-[#C89B3C]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-wider font-semibold text-white/80 mb-1.5">
                        Phone / WhatsApp Number *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 94502 91020"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full bg-[#0A1420] border border-white/10 rounded-xl px-4 py-3 text-xs sm:text-sm text-white placeholder-white/30 focus:outline-none focus:border-[#C89B3C]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs uppercase tracking-wider font-semibold text-white/80 mb-1.5">
                        Location / District
                      </label>
                      <select
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        className="w-full bg-[#0A1420] border border-white/10 rounded-xl px-4 py-3 text-xs sm:text-sm text-white focus:outline-none focus:border-[#C89B3C]"
                      >
                        <option value="Lucknow">Lucknow (Urban / Rural)</option>
                        <option value="Barabanki">Barabanki District</option>
                        <option value="Sitapur">Sitapur District</option>
                        <option value="Hardoi">Hardoi District</option>
                        <option value="Other UP">Other (Uttar Pradesh)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-wider font-semibold text-white/80 mb-1.5">
                        Plot Size / Built-up (Sq. Ft.)
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. 1500 sqft / 30x50 plot"
                        value={formData.plotSize}
                        onChange={(e) => setFormData({ ...formData, plotSize: e.target.value })}
                        className="w-full bg-[#0A1420] border border-white/10 rounded-xl px-4 py-3 text-xs sm:text-sm text-white placeholder-white/30 focus:outline-none focus:border-[#C89B3C]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider font-semibold text-white/80 mb-1.5">
                      Service Requirement
                    </label>
                    <select
                      value={formData.serviceInterest}
                      onChange={(e) => setFormData({ ...formData, serviceInterest: e.target.value })}
                      className="w-full bg-[#0A1420] border border-white/10 rounded-xl px-4 py-3 text-xs sm:text-sm text-white focus:outline-none focus:border-[#C89B3C]"
                    >
                      <option value="Turnkey Home Construction (Gold Tier ₹1,799)">Turnkey Home Construction (Gold Tier ₹1,799)</option>
                      <option value="Luxury Home Construction (Diamond Tier ₹1,999)">Luxury Home Construction (Diamond Tier ₹1,999)</option>
                      <option value="Core Foundation & Structure (Silver Tier ₹1,199)">Core Foundation & Structure (Silver Tier ₹1,199)</option>
                      <option value="Architectural Blueprint & 3D Design">Architectural Blueprint & 3D Design</option>
                      <option value="Modular Kitchen & Interiors">Modular Kitchen & Interiors</option>
                      <option value="Commercial / School / Hospital Construction">Commercial / School / Hospital Construction</option>
                      <option value="Land Mining & Excavation / Heavy Crane">Land Mining & Excavation / Heavy Crane</option>
                      <option value="Direct Material Supply">Direct Material Supply</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider font-semibold text-white/80 mb-1.5">
                      Project Notes (Optional)
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Mention any specific requirements, timeline, or Vastu preferences..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-[#0A1420] border border-white/10 rounded-xl px-4 py-3 text-xs sm:text-sm text-white placeholder-white/30 focus:outline-none focus:border-[#C89B3C] resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-gold-primary w-full py-3.5 text-sm font-semibold justify-center gap-2 mt-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Consultation Request via WhatsApp</span>
                  </button>

                  <p className="text-[11px] text-center text-white/40 pt-1">
                    * All rates quoted exclude GST — as applicable. Confidential site review.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
