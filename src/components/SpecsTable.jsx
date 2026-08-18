import React, { useState } from 'react';
import { specsCategories, specsData } from '../data/specsData';
import { ShieldCheck, Filter, Search, CheckCircle2, Sparkles, Layers } from 'lucide-react';

export default function SpecsTable({ onOpenQuoteModal }) {
  const [activeCategory, setActiveCategory] = useState('All Materials');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredSpecs = specsData.filter((item) => {
    const matchesCategory = activeCategory === 'All Materials' || item.category === activeCategory;
    const matchesSearch =
      item.item.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.silver.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.gold.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.diamond.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="specs-section" className="relative py-24 bg-[#0A1420] border-t border-white/10 overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/3 w-[600px] h-[600px] bg-[#102540]/35 rounded-full blur-[180px] pointer-events-none" />

      <div className="container-custom relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="hud-tag mb-3">
            Material Specifications Matrix
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-white mb-4">
            Certified Materials. <span className="text-gradient-gold">Zero Substitution.</span>
          </h2>
          <p className="text-sm sm:text-base text-white/60 leading-relaxed">
            We operate with strict material traceability. Compare exact brands, cement grades, rebar standards, and luxury finishes across our packages.
          </p>
        </div>

        {/* Filter Toolbar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 w-full md:w-auto">
            {specsCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all border ${
                  activeCategory === cat
                    ? 'bg-[#183354] border-[#C89B3C] text-white shadow'
                    : 'bg-[#0F1D2E] border-white/10 text-white/60 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 text-white/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search material or brand..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-[#0F1D2E] border border-white/10 rounded-full pl-9 pr-4 py-2 text-xs text-white placeholder-white/40 focus:outline-none focus:border-[#C89B3C]"
            />
          </div>
        </div>

        {/* Desktop Specifications Table */}
        <div className="hidden lg:block glass-card rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#0F1D2E] border-b border-white/10 text-xs uppercase tracking-wider font-mono">
                  <th className="py-4 px-6 text-white/70 w-1/4">Specification / Component</th>
                  <th className="py-4 px-6 text-[#B0C4DE] w-1/4 bg-white/[0.01]">
                    <div className="flex items-center gap-1.5 font-bold">
                      <span>Silver Tier</span>
                      <span className="text-[10px] text-white/40 font-normal">(₹1,199/sqft)</span>
                    </div>
                  </th>
                  <th className="py-4 px-6 text-[#C89B3C] w-1/4 bg-[#C89B3C]/5 border-x border-[#C89B3C]/20">
                    <div className="flex items-center gap-1.5 font-bold">
                      <Sparkles className="w-3.5 h-3.5 text-[#C89B3C]" />
                      <span>Gold Tier</span>
                      <span className="text-[10px] text-white/40 font-normal">(₹1,799/sqft)</span>
                    </div>
                  </th>
                  <th className="py-4 px-6 text-[#A5E4F8] w-1/4 bg-white/[0.01]">
                    <div className="flex items-center gap-1.5 font-bold">
                      <span>Diamond Tier</span>
                      <span className="text-[10px] text-white/40 font-normal">(₹1,999/sqft)</span>
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-xs sm:text-sm">
                {filteredSpecs.map((row, idx) => (
                  <tr
                    key={idx}
                    className="hover:bg-white/[0.02] transition-colors"
                  >
                    <td className="py-4 px-6 font-semibold text-white/90">
                      <div className="text-white">{row.item}</div>
                      <div className="text-[10px] font-mono text-white/40 uppercase mt-0.5">
                        {row.category}
                      </div>
                    </td>
                    <td className="py-4 px-6 text-white/70 leading-relaxed bg-white/[0.01]">
                      {row.silver}
                    </td>
                    <td className="py-4 px-6 text-white/90 leading-relaxed bg-[#C89B3C]/[0.03] border-x border-[#C89B3C]/10 font-medium">
                      {row.gold}
                    </td>
                    <td className="py-4 px-6 text-white/80 leading-relaxed bg-white/[0.01]">
                      {row.diamond}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Mobile / Tablet Card View */}
        <div className="lg:hidden space-y-4">
          {filteredSpecs.map((row, idx) => (
            <div key={idx} className="glass-card p-5 rounded-2xl border border-white/10 space-y-3">
              <div>
                <span className="text-[10px] font-mono text-[#C89B3C] uppercase tracking-wider">
                  {row.category}
                </span>
                <h4 className="font-display font-bold text-base text-white">
                  {row.item}
                </h4>
              </div>

              <div className="space-y-2 pt-2 border-t border-white/5 text-xs">
                <div className="p-2.5 rounded-xl bg-white/[0.02] border border-white/5">
                  <span className="font-mono text-[#B0C4DE] font-bold block mb-0.5">
                    Silver (₹1,199/sqft):
                  </span>
                  <span className="text-white/70">{row.silver}</span>
                </div>

                <div className="p-2.5 rounded-xl bg-[#C89B3C]/10 border border-[#C89B3C]/20">
                  <span className="font-mono text-[#C89B3C] font-bold block mb-0.5">
                    Gold (₹1,799/sqft):
                  </span>
                  <span className="text-white/90 font-medium">{row.gold}</span>
                </div>

                <div className="p-2.5 rounded-xl bg-white/[0.02] border border-white/5">
                  <span className="font-mono text-[#A5E4F8] font-bold block mb-0.5">
                    Diamond (₹1,999/sqft):
                  </span>
                  <span className="text-white/80">{row.diamond}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Disclaimer footer */}
        <div className="mt-8 text-center text-xs text-white/40">
          Note: Brand variations are subject to client site approvals during Bill of Quantities finalization. All prices exclude GST — as applicable.
        </div>
      </div>
    </section>
  );
}
