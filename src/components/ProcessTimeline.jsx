import React from 'react';
import { Compass, FileCheck, Layers, Hammer, Sparkles, KeyRound, ArrowRight } from 'lucide-react';

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Architectural Blueprint & 3D Elevation',
    subtitle: 'Vastu & Structural Planning',
    desc: 'Custom space planning, CAD floor plans, load-bearing engineering calculations, and photorealistic 3D dusk exterior elevations.',
    icon: Compass,
    badge: 'Design Stage'
  },
  {
    step: '02',
    title: 'Soil Testing & Site Excavation',
    subtitle: 'Ground Precision',
    desc: 'Hydraulic excavation, anti-termite chemical ground injection, and reinforced concrete footing layout to withstand seismic forces.',
    icon: FileCheck,
    badge: 'Earthwork'
  },
  {
    step: '03',
    title: 'RCC Column Frame & Brickwork',
    subtitle: 'Structural Core',
    desc: 'Fe550 TMT rebar grid, certified cement casting with mechanical vibrators, and 1st-class red clay brick wall masonry.',
    icon: Layers,
    badge: 'Structure'
  },
  {
    step: '04',
    title: 'Plumbing, Electrical & Conduiting',
    subtitle: 'Concealed Services',
    desc: 'SDR-11 CPVC water lines, pressure testing, heavy-gauge FRLS copper electrical conduits, and AC/solar trunking before plastering.',
    icon: Hammer,
    badge: 'Concealed MEP'
  },
  {
    step: '05',
    title: 'Plaster, Putty, Flooring & Railings',
    subtitle: 'Architectural Shell',
    desc: 'Double-coat sand-face plaster, vitrified tiles, SS-304/glass railings, UPVC windows, and designer main entrance gates.',
    icon: Sparkles,
    badge: 'Finishing'
  },
  {
    step: '06',
    title: 'Modular Interiors & Turnkey Handover',
    subtitle: 'Key Handover',
    desc: 'Factory-finished modular kitchen, wardrobe, LED false ceilings, deep site cleaning, and complete walkthrough with zero defect guarantee.',
    icon: KeyRound,
    badge: 'Handover'
  }
];

export default function ProcessTimeline({ onOpenQuoteModal }) {
  return (
    <section id="process-timeline" className="relative py-24 bg-[#0A1420] border-t border-white/10 overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-[#102540]/30 rounded-full blur-[140px] pointer-events-none" />

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="hud-tag mb-3">
            Turnkey Methodology
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-white mb-4">
            How We Build <span className="text-gradient-gold">Without Surprises</span>
          </h2>
          <p className="text-sm sm:text-base text-white/60 leading-relaxed">
            From raw earth to illuminated luxury — our disciplined, 6-stage engineering roadmap ensures every square inch is built to code, on time, and within agreed BOQ rates.
          </p>
        </div>

        {/* 6-Step Process Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROCESS_STEPS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="glass-card p-6 sm:p-8 rounded-2xl relative group overflow-hidden border border-white/10 hover:border-[#C89B3C]/50 transition-all duration-300 flex flex-col justify-between"
              >
                {/* Background watermark step number */}
                <span className="absolute top-3 right-4 font-mono font-extrabold text-5xl text-white/[0.03] group-hover:text-[#C89B3C]/10 transition-colors pointer-events-none">
                  {item.step}
                </span>

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-[#102540] border border-[#C89B3C]/30 flex items-center justify-center text-[#C89B3C] group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#C89B3C] bg-[#C89B3C]/10 px-2.5 py-1 rounded-md border border-[#C89B3C]/20">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-lg sm:text-xl text-white mb-1 group-hover:text-gradient-gold transition-colors">
                    {item.title}
                  </h3>
                  <div className="text-xs text-[#C89B3C] font-mono mb-3">
                    {item.subtitle}
                  </div>

                  <p className="text-xs sm:text-sm text-white/60 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-xs text-white/40 group-hover:text-white/70 transition-colors">
                  <span className="font-mono">Stage {idx + 1} of 6</span>
                  <span className="text-[#C89B3C] font-semibold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    Standardized Checkpoints →
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA bar */}
        <div className="mt-12 glass-card p-6 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 border border-[#C89B3C]/30">
          <div>
            <h4 className="font-display font-bold text-base sm:text-lg text-white">
              Ready to start your foundation in Lucknow or surrounding regions?
            </h4>
            <p className="text-xs text-white/60">
              Get an on-site structural engineer consultation & customized blueprint estimate.
            </p>
          </div>
          <button
            onClick={onOpenQuoteModal}
            className="btn-gold-primary text-xs sm:text-sm py-2.5 px-6 shrink-0"
          >
            <span>Book Site Consultation</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
