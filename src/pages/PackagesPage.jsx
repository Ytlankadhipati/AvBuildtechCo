import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { packagesData } from '../data/packagesData';
import { specsCategories, specsData } from '../data/specsData';
import { CheckCircle2, ArrowRight, Calculator, Sparkles, Star, Search, Filter } from 'lucide-react';
import { fadeInUp, containerVariants, itemVariants, viewportConfig } from '../utils/animations';
import SEO from '../components/SEO';

export default function PackagesPage() {
  const [calculatorSqft, setCalculatorSqft] = useState(1500);
  const [selectedPkgId, setSelectedPkgId] = useState('gold');
  const [activeSpecCategory, setActiveSpecCategory] = useState('All Materials');
  const [searchTerm, setSearchTerm] = useState('');

  const selectedPackage = packagesData.find((p) => p.id === selectedPkgId) || packagesData[1];
  const calculatedEstimate = calculatorSqft * selectedPackage.rate;

  const formattedEstimate = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(calculatedEstimate);

  const filteredSpecs = specsData.filter((item) => {
    const matchesCategory = activeSpecCategory === 'All Materials' || item.category === activeSpecCategory;
    const matchesSearch =
      item.item.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.silver.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.gold.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.diamond.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="bg-[#FAFAFA] text-[#2A2F36]">
      <SEO
        title="Silver, Gold & Diamond Construction Packages | AVBUILDTECH"
        description="Transparent house construction packages in Lucknow starting ₹1,199/sqft. Compare Silver, Gold & Diamond specifications with live cost calculator. View rates!"
        canonicalPath="/packages"
        keywords="construction packages Lucknow, house construction cost per sqft, building rates Lucknow, Silver Gold Diamond package, construction cost calculator"
        breadcrumbs={[
          { name: 'Home', item: '/' },
          { name: 'Packages & Rates', item: '/packages' }
        ]}
      />
      {/* Header */}
      <section className="py-14 md:py-20 bg-[#F2F5F8] border-b border-gray-200">
        <motion.div
          {...fadeInUp}
          className="container-custom text-center max-w-3xl mx-auto"
        >
          <div className="text-xs uppercase font-bold tracking-wider text-[#C89B3C] mb-2">
            Standardized Construction Rates
          </div>
          <h1 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl text-[#102540] mb-4">
            Rate Chart & Material Specifications
          </h1>
          <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
            Transparent per-square-foot construction tiers designed to give you clarity and confidence from day one. All rates are calculated on actual built-up area.
          </p>
          <div className="mt-4 inline-block bg-white px-4 py-1.5 rounded-full border border-gray-300 text-xs font-semibold text-[#102540] shadow-sm">
            * All packages are Excluding GST — as applicable
          </div>
        </motion.div>
      </section>

      {/* Package Cards */}
      <section className="py-16 bg-white border-b border-gray-200">
        <div className="container-custom">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={viewportConfig}
            className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch mb-16"
          >
            {packagesData.map((pkg) => (
              <motion.div
                key={pkg.id}
                variants={itemVariants}
                className={`rounded-2xl p-7 sm:p-8 flex flex-col justify-between hover-lift ${
                  pkg.popular
                    ? 'bg-white border-2 border-[#C89B3C] shadow-lg relative lg:-translate-y-2'
                    : 'bg-white border border-gray-200 shadow-sm'
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#C89B3C] text-white font-bold text-xs uppercase tracking-wider px-4 py-1 rounded-full shadow flex items-center gap-1.5">
                    <Star className="w-3.5 h-3.5 fill-white" />
                    <span>Most Popular Choice</span>
                  </div>
                )}

                <div>
                  <div className="text-xs uppercase font-bold tracking-wider text-gray-500 mb-1">
                    {pkg.badge}
                  </div>
                  <h2 className="font-heading font-bold text-2xl sm:text-3xl text-[#102540] mb-2">
                    {pkg.name}
                  </h2>
                  <p className="text-xs sm:text-sm text-gray-600 mb-6 leading-relaxed">
                    {pkg.tagline}
                  </p>

                  <div className="p-4 rounded-xl bg-[#F2F5F8] border border-gray-200 mb-6">
                    <div className="flex items-baseline gap-1">
                      <span className="font-heading font-extrabold text-3xl sm:text-4xl text-[#102540]">
                        ₹{pkg.rate.toLocaleString('en-IN')}
                      </span>
                      <span className="text-xs text-gray-500 font-medium">/ sq.ft.</span>
                    </div>
                    <div className="text-[11px] text-[#C89B3C] font-semibold mt-1">
                      Excluding GST — as applicable
                    </div>
                  </div>

                  <div className="space-y-2.5 mb-8 text-xs sm:text-sm text-gray-700">
                    <div className="font-semibold text-[#102540] text-xs uppercase tracking-wider pb-1 border-b border-gray-100">
                      Standard Package Inclusions:
                    </div>
                    {pkg.features.map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#C89B3C] shrink-0 mt-0.5" />
                        <span className="leading-snug">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="p-3 rounded-lg bg-[#F2F5F8] border border-gray-200 text-[11px] text-gray-600 mb-6 leading-relaxed italic">
                    <strong className="text-[#102540] not-italic">Ideal For: </strong>
                    {pkg.idealFor}
                  </div>

                  <Link
                    to="/contact"
                    className={
                      pkg.popular
                        ? 'btn-gold w-full py-3 text-xs sm:text-sm justify-center'
                        : 'btn-outline-navy w-full py-3 text-xs sm:text-sm justify-center'
                    }
                  >
                    <span>Request BOQ for {pkg.name}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Simple Cost Estimator */}
          <motion.div
            {...fadeInUp}
            className="bg-[#F2F5F8] rounded-2xl p-8 sm:p-10 border border-gray-200 max-w-4xl mx-auto hover-lift"
          >
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C89B3C] mb-2">
              <Calculator className="w-4 h-4" />
              <span>Simple Cost Estimator</span>
            </div>
            <h3 className="font-heading font-bold text-2xl text-[#102540] mb-2">
              Calculate Approximate Base Investment
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 mb-6">
              Enter your proposed built-up area and select a package to see a transparent estimation.
            </p>

            {/* Package Selector */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
              {packagesData.map((pkg) => (
                <button
                  key={pkg.id}
                  type="button"
                  onClick={() => setSelectedPkgId(pkg.id)}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    selectedPkgId === pkg.id
                      ? 'bg-white border-[#C89B3C] shadow-sm ring-1 ring-[#C89B3C]'
                      : 'bg-white/60 border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="font-heading font-bold text-sm text-[#102540]">{pkg.name}</div>
                  <div className="text-xs font-semibold text-[#C89B3C]">₹{pkg.rate}/sqft</div>
                </button>
              ))}
            </div>

            {/* Sqft Slider & Input */}
            <div className="bg-white p-5 rounded-xl border border-gray-200 mb-6">
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs uppercase font-bold tracking-wider text-gray-600">
                  Built-up Construction Area:
                </label>
                <div className="flex items-center gap-1.5">
                  <input
                    type="number"
                    min="500"
                    max="10000"
                    value={calculatorSqft}
                    onChange={(e) => setCalculatorSqft(Number(e.target.value))}
                    className="w-24 px-2.5 py-1 text-right font-mono font-bold text-sm bg-[#F2F5F8] border border-gray-300 rounded text-[#102540] focus:outline-none focus:border-[#C89B3C]"
                  />
                  <span className="text-xs text-gray-500 font-medium">sq.ft.</span>
                </div>
              </div>

              <input
                type="range"
                min="500"
                max="8000"
                step="50"
                value={calculatorSqft}
                onChange={(e) => setCalculatorSqft(Number(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#C89B3C]"
              />
              <div className="flex justify-between text-[10px] text-gray-400 font-mono mt-1.5">
                <span>500 sqft</span>
                <span>2,500 sqft</span>
                <span>5,000 sqft</span>
                <span>8,000 sqft</span>
              </div>
            </div>

            {/* Result Box */}
            <div className="p-5 rounded-xl bg-white border border-gray-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <span className="text-[11px] uppercase font-bold tracking-wider text-gray-500 block">
                  Estimated Base Cost ({selectedPackage.name})
                </span>
                <div className="font-heading font-extrabold text-2xl sm:text-3xl text-[#102540] mt-0.5">
                  {formattedEstimate}
                </div>
                <div className="text-xs text-[#C89B3C] font-medium mt-0.5">
                  * Price = {calculatorSqft} sqft × ₹{selectedPackage.rate}/sqft (Excluding GST — final quote after site visit)
                </div>
              </div>

              <Link to="/contact" className="btn-gold text-xs sm:text-sm py-2.5 px-6 shrink-0 w-full sm:w-auto text-center">
                <span>Request Site Visit</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Material Specifications Table Matrix */}
      <section className="py-16 bg-[#F2F5F8] border-b border-gray-200">
        <div className="container-custom">
          <motion.div
            {...fadeInUp}
            className="text-center max-w-3xl mx-auto mb-10"
          >
            <div className="text-xs uppercase font-bold tracking-wider text-[#C89B3C] mb-2">
              Detailed BOQ Breakdown
            </div>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-[#102540] mb-3">
              Comprehensive Material Specifications Matrix
            </h2>
            <p className="text-xs sm:text-sm text-gray-600">
              Compare exact brands, foundation depths, cement grades, and luxury finishes across Silver, Gold, and Diamond tiers.
            </p>
          </motion.div>

          {/* Filter Toolbar */}
          <motion.div
            {...fadeInUp}
            className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6"
          >
            <div className="flex flex-wrap gap-2">
              {specsCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveSpecCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all border ${
                    activeSpecCategory === cat
                      ? 'bg-[#102540] border-[#102540] text-white shadow-sm'
                      : 'bg-white border-gray-200 text-gray-600 hover:text-[#102540]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-64">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search material or brand..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-white border border-gray-200 rounded-full pl-9 pr-4 py-1.5 text-xs text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#C89B3C]"
              />
            </div>
          </motion.div>

          {/* Table Container */}
          <motion.div
            {...fadeInUp}
            className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden"
          >
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#102540] text-white text-xs uppercase tracking-wider font-semibold">
                    <th className="py-3.5 px-6 w-1/4">Material / Item</th>
                    <th className="py-3.5 px-6 w-1/4 text-gray-200">
                      Silver (₹1,199/sqft)
                    </th>
                    <th className="py-3.5 px-6 w-1/4 text-[#C89B3C] bg-[#173256]">
                      Gold (₹1,799/sqft)
                    </th>
                    <th className="py-3.5 px-6 w-1/4 text-blue-200">
                      Diamond (₹1,999/sqft)
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-xs sm:text-sm text-gray-700">
                  {filteredSpecs.map((row, idx) => (
                    <tr key={idx} className="hover:bg-gray-50/70 transition-colors">
                      <td className="py-4 px-6 font-semibold text-[#102540]">
                        <div>{row.item}</div>
                        <span className="text-[10px] uppercase font-bold text-gray-400 block mt-0.5">
                          {row.category}
                        </span>
                      </td>
                      <td className="py-4 px-6 leading-relaxed">
                        {row.silver}
                      </td>
                      <td className="py-4 px-6 leading-relaxed bg-[#FBF4E6]/40 font-medium text-gray-900 border-x border-gray-100">
                        {row.gold}
                      </td>
                      <td className="py-4 px-6 leading-relaxed">
                        {row.diamond}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>

          <div className="mt-4 text-center text-xs text-gray-500">
            * All material brands subject to written confirmation in contract Bill of Quantities (BOQ). Excluding GST — as applicable.
          </div>
        </div>
      </section>
    </div>
  );
}
