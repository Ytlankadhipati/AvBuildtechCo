import React, { useState } from 'react';
import { packagesData } from '../data/packagesData';
import { Check, Sparkles, ArrowRight, ShieldCheck, Calculator, Star } from 'lucide-react';

export default function PackagesSection({ onSelectPackage }) {
  const [calculatorSqft, setCalculatorSqft] = useState(1500);
  const [activeTab, setActiveTab] = useState('gold');

  const activePkg = packagesData.find((p) => p.id === activeTab) || packagesData[1];
  const calculatedTotal = calculatorSqft * activePkg.rate;

  const formattedTotal = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(calculatedTotal);

  return (
    <section id="packages-section" className="relative py-24 bg-[#0A1420] border-t border-white/10 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-1/4 w-[600px] h-[600px] bg-[#102540]/40 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-[500px] h-[500px] bg-[#C89B3C]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="hud-tag mb-3">
            Transparent Pricing Structure
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-white mb-4">
            Constructed with <span className="text-gradient-gold">Uncompromising Standards</span>
          </h2>
          <p className="text-sm sm:text-base text-white/60 leading-relaxed">
            Choose the construction tier tailored to your vision. Every rupee is accounted for with an itemized Bill of Quantities (BOQ).
          </p>
          <div className="mt-3 inline-block bg-[#102540] px-4 py-1.5 rounded-full border border-[#C89B3C]/30 text-xs font-mono text-[#C89B3C]">
            * All package rates are Excluding GST — as applicable
          </div>
        </div>

        {/* 3 Package Comparison Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch mb-16">
          {packagesData.map((pkg) => {
            const isPopular = pkg.popular;
            return (
              <div
                key={pkg.id}
                className={`glass-card rounded-3xl p-7 sm:p-8 flex flex-col justify-between relative transition-all duration-300 ${
                  isPopular
                    ? 'border-2 border-[#C89B3C] shadow-2xl bg-[#0F1D2E]/95 lg:-translate-y-2'
                    : 'border border-white/10 hover:border-white/20'
                }`}
              >
                {/* Popular Pill */}
                {isPopular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#C89B3C] to-[#E8C170] text-black font-display font-bold text-xs uppercase tracking-widest px-4 py-1 rounded-full shadow-lg flex items-center gap-1.5">
                    <Star className="w-3.5 h-3.5 fill-black" />
                    <span>Most Popular Choice</span>
                  </div>
                )}

                <div>
                  {/* Card Header */}
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs uppercase tracking-wider font-semibold font-mono text-white/50">
                      {pkg.badge}
                    </span>
                  </div>

                  <h3 className={`font-display font-bold text-2xl sm:text-3xl mb-2 ${pkg.gradientClass}`}>
                    {pkg.name}
                  </h3>

                  <p className="text-xs sm:text-sm text-white/60 mb-6 leading-relaxed">
                    {pkg.tagline}
                  </p>

                  {/* Price Block */}
                  <div className="p-4 rounded-2xl bg-[#0A1420]/80 border border-white/10 mb-6">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-3xl sm:text-4xl font-display font-extrabold text-white">
                        ₹{pkg.rate.toLocaleString('en-IN')}
                      </span>
                      <span className="text-xs sm:text-sm text-white/60 font-mono">
                        / sq.ft.
                      </span>
                    </div>
                    <div className="text-[11px] text-[#C89B3C] font-mono mt-1">
                      Excluding GST — as applicable
                    </div>
                  </div>

                  {/* Features List */}
                  <div className="space-y-3 mb-8">
                    <div className="text-xs font-semibold uppercase tracking-wider text-white/80 pb-1 border-b border-white/10">
                      Key Inclusions:
                    </div>
                    {pkg.features.map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-white/80">
                        <Check className="w-4 h-4 text-[#C89B3C] shrink-0 mt-0.5" />
                        <span className="leading-snug">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer / CTA */}
                <div>
                  <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5 text-[11px] text-white/60 mb-6 leading-relaxed italic">
                    <strong className="text-white/80 not-italic">Best For: </strong>
                    {pkg.idealFor}
                  </div>

                  <button
                    onClick={() => onSelectPackage(pkg.id)}
                    className={
                      isPopular
                        ? 'btn-gold-primary w-full py-3 text-sm justify-center'
                        : 'btn-secondary-ghost w-full py-3 text-sm justify-center'
                    }
                  >
                    <span>Choose {pkg.name}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* =========================================================================
            LIVE COST ESTIMATOR SLIDER (Built-up Area x Rate)
           ========================================================================= */}
        <div className="glass-card rounded-3xl p-8 sm:p-10 border border-[#C89B3C]/40 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none hidden md:block">
            <Calculator className="w-40 h-40 text-[#C89B3C]" />
          </div>

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#102540] border border-[#C89B3C]/30 text-[#C89B3C] text-xs font-semibold uppercase tracking-wider mb-4">
              <Calculator className="w-3.5 h-3.5" />
              <span>Interactive Cost Calculator</span>
            </div>

            <h3 className="font-display font-bold text-2xl sm:text-3xl text-white mb-2">
              Calculate Your Estimated Project Investment
            </h3>
            <p className="text-xs sm:text-sm text-white/60 mb-8">
              Adjust your proposed built-up area to get a live, transparent base estimate across our construction packages.
            </p>

            {/* Package Selector Tabs inside calculator */}
            <div className="flex flex-wrap gap-3 mb-6">
              {packagesData.map((pkg) => (
                <button
                  key={pkg.id}
                  onClick={() => setActiveTab(pkg.id)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all border ${
                    activeTab === pkg.id
                      ? 'bg-[#183354] border-[#C89B3C] text-white shadow-md'
                      : 'bg-[#0A1420] border-white/10 text-white/60 hover:text-white'
                  }`}
                >
                  {pkg.name} (₹{pkg.rate}/sqft)
                </button>
              ))}
            </div>

            {/* Sqft Slider Control */}
            <div className="bg-[#0A1420]/80 p-6 rounded-2xl border border-white/10 mb-8">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs sm:text-sm font-medium text-white/80">
                  Select Built-up Construction Area:
                </span>
                <span className="font-mono font-bold text-xl sm:text-2xl text-[#C89B3C]">
                  {calculatorSqft.toLocaleString('en-IN')} <span className="text-xs text-white/60 font-normal">sq.ft.</span>
                </span>
              </div>

              <input
                type="range"
                min="500"
                max="8000"
                step="50"
                value={calculatorSqft}
                onChange={(e) => setCalculatorSqft(Number(e.target.value))}
                className="w-full h-2.5 bg-[#14263D] rounded-lg appearance-none cursor-pointer accent-[#C89B3C]"
              />

              <div className="flex justify-between text-[11px] text-white/40 font-mono mt-2">
                <span>500 sqft (Compact)</span>
                <span>2,000 sqft (Duplex)</span>
                <span>4,000 sqft (Villa)</span>
                <span>8,000 sqft (Mansion)</span>
              </div>
            </div>

            {/* Estimated Total Card */}
            <div className="p-6 rounded-2xl bg-gradient-to-r from-[#102540] to-[#0F1D2E] border border-[#C89B3C]/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div>
                <span className="text-xs uppercase tracking-wider font-mono text-white/50 block">
                  Estimated Base Construction Cost ({activePkg.name})
                </span>
                <div className="font-display font-extrabold text-3xl sm:text-4xl text-gradient-gold mt-1">
                  {formattedTotal}
                </div>
                <div className="text-xs text-[#C89B3C] font-mono mt-1">
                  * Price = {calculatorSqft} sqft × ₹{activePkg.rate}/sqft (Excluding GST — as applicable)
                </div>
              </div>

              <button
                onClick={() => onSelectPackage(activePkg.id)}
                className="btn-gold-primary text-sm py-3 px-8 shrink-0 w-full sm:w-auto justify-center"
              >
                <span>Get Detailed BOQ for this Size</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
