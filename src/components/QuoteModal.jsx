import React, { useState } from 'react';
import { X, Check, Calculator, MessageSquare, Phone, MapPin, Sparkles, ArrowRight } from 'lucide-react';

const PACKAGES = [
  { id: 'silver', name: 'Silver Tier', rate: 1199, desc: 'Engineered Foundation & Full Brickwork' },
  { id: 'gold', name: 'Gold Tier', rate: 1799, desc: 'Complete Shell, Railings & Turnkey Finishing', popular: true },
  { id: 'diamond', name: 'Diamond Tier', rate: 1999, desc: 'Full Luxury Interiors, Kitchen & False Ceilings' },
];

const LOCATIONS = ['Lucknow', 'Barabanki', 'Sitapur', 'Hardoi', 'Other (UP)'];

export default function QuoteModal({ isOpen, onClose, initialPackage = 'gold', initialSqft = 1500 }) {
  const [selectedPkg, setSelectedPkg] = useState(initialPackage);
  const [sqft, setSqft] = useState(initialSqft);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('Lucknow');

  if (!isOpen) return null;

  const activePackageObj = PACKAGES.find((p) => p.id === selectedPkg) || PACKAGES[1];
  const estimatedCost = (sqft * activePackageObj.rate);

  const formattedCost = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(estimatedCost);

  const handleWhatsAppQuote = (e) => {
    e.preventDefault();
    const msg = `Hello AVBUILDTECH Team,\n\nI would like to request an official construction estimate for my project:\n\n• Package: ${activePackageObj.name} (₹${activePackageObj.rate}/sqft)\n• Built-up Area: ${sqft} sq.ft.\n• Estimated Base Cost: ${formattedCost} (Excl. GST)\n• Location: ${location}\n• Name: ${name || 'Prospective Homeowner'}\n• Contact: ${phone || 'Not specified'}\n\nPlease share the detailed Bill of Quantities (BOQ).`;

    const encoded = encodeURIComponent(msg);
    window.open(`https://wa.me/919450291020?text=${encoded}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#0A1420]/85 backdrop-blur-xl transition-opacity"
        onClick={onClose}
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-2xl bg-[#0F1D2E] border border-[#C89B3C]/30 rounded-3xl p-6 sm:p-8 shadow-2xl z-10 my-8">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-white/60 hover:text-white bg-white/5 hover:bg-white/10 transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="mb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#102540] border border-[#C89B3C]/30 text-[#C89B3C] text-xs font-semibold uppercase tracking-wider mb-2">
            <Calculator className="w-3.5 h-3.5" />
            <span>Instant Cost Estimator</span>
          </div>
          <h3 className="font-display font-bold text-2xl sm:text-3xl text-white">
            Get Your Construction Estimate
          </h3>
          <p className="text-sm text-white/60 mt-1">
            Transparent pricing based on actual built-up area. Excluding GST — as applicable.
          </p>
        </div>

        {/* Form Body */}
        <form onSubmit={handleWhatsAppQuote} className="space-y-6">
          {/* Step 1: Package Choice */}
          <div>
            <label className="block text-xs uppercase tracking-wider font-semibold text-white/80 mb-3">
              1. Select Construction Tier
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {PACKAGES.map((pkg) => {
                const isSelected = selectedPkg === pkg.id;
                return (
                  <button
                    key={pkg.id}
                    type="button"
                    onClick={() => setSelectedPkg(pkg.id)}
                    className={`p-3.5 rounded-xl text-left border transition-all flex flex-col justify-between ${isSelected
                        ? 'bg-[#183354] border-[#C89B3C] shadow-lg ring-1 ring-[#C89B3C]'
                        : 'bg-[#0A1420]/60 border-white/10 hover:border-white/20'
                      }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-display font-bold text-sm text-white">{pkg.name}</span>
                      {isSelected && <Check className="w-4 h-4 text-[#C89B3C]" />}
                    </div>
                    <span className="text-base font-mono font-bold text-[#C89B3C]">
                      ₹{pkg.rate.toLocaleString('en-IN')}<span className="text-[10px] text-white/50 font-normal">/sqft</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Built-up Area Slider */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs uppercase tracking-wider font-semibold text-white/80">
                2. Built-up Area (Sq. Ft.)
              </label>
              <span className="font-mono font-bold text-lg text-white bg-[#0A1420] px-3 py-1 rounded-lg border border-white/10">
                {Number(sqft).toLocaleString('en-IN')} <span className="text-xs text-[#C89B3C]">sqft</span>
              </span>
            </div>

            <input
              type="range"
              min="500"
              max="10000"
              step="50"
              value={sqft}
              onChange={(e) => setSqft(Number(e.target.value))}
              className="w-full h-2 bg-[#0A1420] rounded-lg appearance-none cursor-pointer accent-[#C89B3C]"
            />
            <div className="flex justify-between text-[10px] text-white/40 font-mono mt-1">
              <span>500 sqft</span>
              <span>2,500 sqft</span>
              <span>5,000 sqft</span>
              <span>10,000 sqft</span>
            </div>
          </div>

          {/* Step 3: Location and Contact Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold text-white/80 mb-2">
                Project City / District
              </label>
              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full bg-[#0A1420] border border-white/10 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#C89B3C]"
              >
                {LOCATIONS.map((loc) => (
                  <option key={loc} value={loc} className="bg-[#0A1420] text-white">
                    {loc}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold text-white/80 mb-2">
                Phone Number (Optional)
              </label>
              <input
                type="tel"
                placeholder="+91 98765 43210"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-[#0A1420] border border-white/10 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-white/30 focus:outline-none focus:border-[#C89B3C]"
              />
            </div>
          </div>

          {/* Calculated Output Box */}
          <div className="p-4 rounded-2xl bg-[#0A1420] border border-[#C89B3C]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <span className="text-[11px] uppercase tracking-wider text-white/50 block font-mono">
                Estimated Base Construction Cost
              </span>
              <div className="font-display font-extrabold text-2xl sm:text-3xl text-gradient-gold">
                {formattedCost}
              </div>
            </div>
            <div className="text-right sm:text-right text-[11px] text-white/50">
              <span>Rate: ₹{activePackageObj.rate}/sqft</span>
              <div className="text-[#C89B3C] font-mono">* Excluding GST — as applicable</div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              type="submit"
              className="btn-gold-primary py-3 px-6 flex-1 text-sm justify-center gap-2"
            >
              <MessageSquare className="w-4 h-4 text-[#25D366]" />
              <span>Send to WhatsApp (+91 94502 91020)</span>
            </button>

            <a
              href="tel:+918808882417"
              className="btn-secondary-ghost py-3 px-6 text-sm justify-center gap-2"
            >
              <Phone className="w-4 h-4 text-[#C89B3C]" />
              <span>Call Direct (+91 88088 82417)</span>
            </a>
          </div>
        </form>
      </div>
    </div>
  );
}
