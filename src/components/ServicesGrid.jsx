import React from 'react';
import { servicesData } from '../data/servicesData';
import {
  Pickaxe,
  Users,
  Briefcase,
  Compass,
  Palette,
  Truck,
  Flame,
  ChefHat,
  SunMedium,
  GraduationCap,
  Hospital,
  Boxes,
  ArrowUpRight,
  MessageSquare
} from 'lucide-react';

const ICON_MAP = {
  'excavation': Pickaxe,
  'staff-deployment': Users,
  'consultancy': Briefcase,
  'architectural-design': Compass,
  'interior-design': Palette,
  'crane-services': Truck,
  'bhumi-pujan': Flame,
  'modular-kitchen': ChefHat,
  'solar-installation': SunMedium,
  'schools-construction': GraduationCap,
  'hospitals-construction': Hospital,
  'material-supply': Boxes,
};

export default function ServicesGrid({ onOpenQuoteModal }) {
  const handleWhatsAppInquiry = (serviceTitle) => {
    const msg = `Hello AVBUILDTECH,\n\nI am interested in your specialized service: "${serviceTitle}".\nPlease share more details and availability in Lucknow / nearby districts.`;
    window.open(`https://wa.me/919450291020?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <section id="services-grid" className="relative py-24 bg-[#0A1420] border-t border-white/10 overflow-hidden">
      {/* Subtle blueprint grid */}
      <div className="absolute inset-0 blueprint-grid-bg opacity-40 pointer-events-none" />

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="hud-tag mb-3">
            Comprehensive Capabilities
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-white mb-4">
            Specialized <span className="text-gradient-gold">Services & Solutions</span>
          </h2>
          <p className="text-sm sm:text-base text-white/60 leading-relaxed">
            Beyond turnkey homes, AVBUILDTECH provides end-to-end civil engineering, equipment deployment, institutional building, and material procurement across Uttar Pradesh.
          </p>
        </div>

        {/* 12 Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {servicesData.map((svc) => {
            const Icon = ICON_MAP[svc.id] || Compass;
            return (
              <div
                key={svc.id}
                className="glass-card p-6 rounded-2xl border border-white/10 hover:border-[#C89B3C]/50 flex flex-col justify-between group transition-all duration-300 relative overflow-hidden"
              >
                <div>
                  {/* Top Icon & Tag */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-xl bg-[#102540] border border-[#C89B3C]/30 flex items-center justify-center text-[#C89B3C] group-hover:scale-110 group-hover:bg-[#183354] transition-all">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] uppercase font-mono font-semibold text-white/50 bg-white/5 px-2 py-1 rounded">
                      {svc.tag}
                    </span>
                  </div>

                  {/* Title & Category */}
                  <div className="text-[11px] font-mono text-[#C89B3C] font-semibold mb-1">
                    {svc.category}
                  </div>
                  <h3 className="font-display font-bold text-base sm:text-lg text-white mb-2 group-hover:text-gradient-gold transition-colors">
                    {svc.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs text-white/60 leading-relaxed mb-6">
                    {svc.desc}
                  </p>
                </div>

                {/* Card Action */}
                <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                  <button
                    onClick={() => handleWhatsAppInquiry(svc.title)}
                    className="text-xs text-[#C89B3C] hover:text-[#E8C170] font-semibold flex items-center gap-1.5 transition-colors focus:outline-none"
                  >
                    <span>Inquire on WhatsApp</span>
                    <MessageSquare className="w-3.5 h-3.5 text-[#25D366]" />
                  </button>
                  <span className="text-white/20 group-hover:text-white/60 transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Banner */}
        <div className="mt-12 text-center">
          <p className="text-xs text-white/50 mb-4">
            Need a customized contractor or heavy machinery solution for your site?
          </p>
          <a
            href="tel:+919936357740"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#C89B3C] hover:underline"
          >
            <span>Call Our Technical Desk: +91 88088 82417</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
