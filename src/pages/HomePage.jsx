import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Phone,
  MessageSquare,
  Sparkles,
  MapPin,
  FileText,
  Clock,
  Layers,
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
  Quote
} from 'lucide-react';
import { servicesData } from '../data/servicesData';
import { packagesData } from '../data/packagesData';
import heroVillaWideImg from '../assets/hero_architectural_villa_wide.jpg';
import constructionSupervisionImg from '../assets/construction_supervision_quality.jpg';
import Architectural3DParticles from '../components/Architectural3DParticles';
import {
  heroBadgeVariant,
  heroHeadlineVariant,
  heroSubtextVariant,
  heroCtaVariant,
  heroLocationVariant,
  containerVariants,
  itemVariants,
  fadeInUp,
  imageReveal,
  viewportConfig,
  smoothEase
} from '../utils/animations';
import SEO, { BASE_LOCAL_BUSINESS_SCHEMA } from '../components/SEO';
import SafeImage from '../components/SafeImage';

// ─── Hero Statistics ── Edit values here only ─────────────────────────────────
const HERO_STATS = [
  { value: 70, suffix: '+', label: 'Projects' },
  { value: 15, suffix: '+', label: 'Years' },
  { value: 375, suffix: '+', label: 'Team Members' },
];

const SERVICE_ICONS = {
  'excavation': Pickaxe,
  'staff-deployment': Users,
  'consultancy': Briefcase,
  'architectural-design': Compass,
  'interior-design': Palette,
  'crane-services': Truck,
  'bhumi-pujan': Flame,
  'modular-kitchen': ChefHat,
  'solar-installation': SunMedium,
  'schools': GraduationCap,
  'hospitals': Hospital,
  'material-supply': Boxes,
};

export default function HomePage() {
  // Count-up animation for hero statistics
  const [statCounts, setStatCounts] = useState(HERO_STATS.map(() => 0));

  useEffect(() => {
    const timers = HERO_STATS.map((stat, idx) => {
      const duration = 1600;
      let rafId;
      const timer = setTimeout(() => {
        const start = performance.now();
        const tick = (now) => {
          const p = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          setStatCounts(prev => {
            const next = [...prev];
            next[idx] = Math.floor(eased * stat.value);
            return next;
          });
          if (p < 1) rafId = requestAnimationFrame(tick);
        };
        rafId = requestAnimationFrame(tick);
      }, 600 + idx * 150); // stagger start: 600ms base delay
      return () => { clearTimeout(timer); cancelAnimationFrame(rafId); };
    });
    return () => timers.forEach(cancel => cancel());
  }, []);

  return (
    <div className="bg-[#FAFAFA] text-[#2A2F36]">
      <SEO
        title="Turnkey Home Construction & Interiors in Lucknow | AVBUILDTECH"
        description="Leading turnkey house construction and interior design company in Lucknow, Barabanki & Sitapur. Transparent packages from ₹1,199/sqft. Book free site review!"
        canonicalPath="/"
        keywords="AVBUILDTECH, construction company Lucknow, turnkey home builders Lucknow, house construction contractors Lucknow, interior design Lucknow, modular kitchen, building packages"
        schema={BASE_LOCAL_BUSINESS_SCHEMA}
      />
      {/* 1. FULL-WIDTH ARCHITECTURAL BACKGROUND HERO */}
      <section className="relative min-h-[82vh] lg:min-h-[88vh] flex items-center bg-[#070F18] text-white overflow-hidden">
        {/* Full-width Background Architectural Image with Subtle Scale Animation */}
        <motion.div
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: smoothEase }}
          className="absolute inset-0 z-0"
        >
          <img
            src={heroVillaWideImg}
            alt="AVBUILDTECH Luxury Architectural Residential Villa Construction"
            className="w-full h-full object-cover object-center lg:object-[center_right]"
            fetchPriority="high"
          />
        </motion.div>

        {/* Multi-Stop Dark Cinematic Gradient Overlays for Crystal Clear Typography Contrast */}
        {/* Left-to-Right dark navy gradient: heavier on left, open and translucent on the right */}
        <div className="absolute inset-0 z-1 bg-gradient-to-r from-[#070F18]/95 via-[#070F18]/85 via-50% md:via-55% to-[#070F18]/30 pointer-events-none" />

        {/* Top & Bottom subtle vignettes for smooth edge transitions */}
        <div className="absolute inset-0 z-1 bg-gradient-to-b from-[#070F18]/50 via-transparent to-[#070F18]/70 pointer-events-none" />

        {/* 3D Floating Architectural Wireframe Cubes & Nodes Animation */}
        <Architectural3DParticles className="z-2" />

        {/* Hero Content Overlay */}
        <div className="container-custom relative z-10 py-16 md:py-24 lg:py-28">
          <div className="max-w-3xl space-y-6 md:space-y-7">
            {/* Badge */}
            <motion.div
              variants={heroBadgeVariant}
              initial="initial"
              animate="animate"
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#102540]/80 backdrop-blur-md border border-[#C89B3C]/50 text-white text-xs font-semibold uppercase tracking-wider shadow-lg"
            >
              <ShieldCheck className="w-4 h-4 text-[#C89B3C]" />
              <span>TURNKEY CONSTRUCTION & INTERIORS • LUCKNOW</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              variants={heroHeadlineVariant}
              initial="initial"
              animate="animate"
              className="font-heading font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-[4rem] text-white tracking-tight leading-[1.08]"
            >
              Building Spaces. <br />
              <span className="text-gradient-gold">Creating Legacies.</span>
            </motion.h1>

            {/* Description */}
            <motion.p
              variants={heroSubtextVariant}
              initial="initial"
              animate="animate"
              className="text-base sm:text-lg md:text-xl text-gray-200/90 max-w-2xl leading-relaxed font-normal"
            >
              Turnkey construction & bespoke interiors — transparent pricing, honest craftsmanship, serving Lucknow, Barabanki, Sitapur & Hardoi.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={heroCtaVariant}
              initial="initial"
              animate="animate"
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <Link
                to="/contact"
                className="btn-gold text-sm sm:text-base py-3.5 px-8 group shadow-xl hover:shadow-2xl"
              >
                <span>Free Quote</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              <Link
                to="/packages"
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/40 hover:border-white/70 backdrop-blur-md text-sm sm:text-base py-3.5 px-8 rounded-lg font-semibold transition-all duration-300 shadow-md"
              >
                <span>View Packages</span>
              </Link>
            </motion.div>

            {/* Service Locations Summary */}
            <motion.div
              variants={heroLocationVariant}
              initial="initial"
              animate="animate"
              className="pt-2 flex items-center gap-2 text-xs sm:text-sm text-gray-300/90 font-medium"
            >
              <MapPin className="w-4 h-4 text-[#C89B3C] shrink-0" />
              <span>Serving Lucknow • Barabanki • Sitapur • Hardoi</span>
            </motion.div>

            {/* ── Statistics Strip ──────────────────────────────────────────── */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.92, ease: smoothEase }}
              className="w-full pt-5 mt-1 border-t border-white/15"
              aria-label="Company statistics"
            >
              <div className="grid grid-cols-3 gap-3 sm:gap-6 max-w-sm">
                {HERO_STATS.map((stat, idx) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.65, delay: 0.95 + idx * 0.12, ease: smoothEase }}
                    className="flex flex-col items-start gap-0"
                  >
                    <span
                      className="font-heading font-extrabold text-2xl sm:text-3xl leading-none tracking-tight"
                      style={{ color: '#C89B3C' }}
                    >
                      {statCounts[idx]}{stat.suffix}
                    </span>
                    <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-widest text-gray-300/70 mt-1">
                      {stat.label}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            {/* ─────────────────────────────────────────────────────────────── */}
          </div>
        </div>
      </section>

      {/* 2. TRUST STRIP (Clean & Premium 4-Item Bar with Desktop Separators) */}
      <section className="bg-white py-7 border-b border-gray-200 shadow-xs relative z-10">
        <div className="container-custom">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={viewportConfig}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0 items-center text-center divide-y md:divide-y-0 md:divide-x divide-gray-200"
          >
            <motion.div variants={itemVariants} className="flex flex-col items-center px-4 py-2">
              <CheckCircle2 className="w-5 h-5 text-[#C89B3C] mb-1.5" />
              <span className="font-heading font-bold text-sm text-[#102540]">Transparent Pricing</span>
              <span className="text-[11px] text-gray-500 mt-0.5">Itemized BOQ per sq.ft.</span>
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-col items-center px-4 py-2">
              <CheckCircle2 className="w-5 h-5 text-[#C89B3C] mb-1.5" />
              <span className="font-heading font-bold text-sm text-[#102540]">No Hidden Charges</span>
              <span className="text-[11px] text-gray-500 mt-0.5">Clear material specifications</span>
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-col items-center px-4 py-2">
              <CheckCircle2 className="w-5 h-5 text-[#C89B3C] mb-1.5" />
              <span className="font-heading font-bold text-sm text-[#102540]">Site Supervision</span>
              <span className="text-[11px] text-gray-500 mt-0.5">Dedicated civil engineers</span>
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-col items-center px-4 py-2">
              <CheckCircle2 className="w-5 h-5 text-[#C89B3C] mb-1.5" />
              <span className="font-heading font-bold text-sm text-[#102540]">Quality-Checked Materials</span>
              <span className="text-[11px] text-gray-500 mt-0.5">Certified cement, steel & bricks</span>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 3. SERVICES OVERVIEW (Grid of all 12 services) */}
      <section className="py-20 bg-[#F2F5F8]">
        <div className="container-custom">
          <motion.div
            {...fadeInUp}
            className="text-center max-w-3xl mx-auto mb-14"
          >
            <div className="text-xs uppercase font-bold tracking-wider text-[#C89B3C] mb-2">
              Full Range of Capabilities
            </div>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#102540] mb-3">
              Comprehensive Construction & Interiors
            </h2>
            <p className="text-sm sm:text-base text-gray-600">
              From raw land preparation to modular interiors, we manage the entire construction lifecycle with dedicated engineering teams.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={viewportConfig}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {servicesData.map((svc) => {
              const Icon = SERVICE_ICONS[svc.id] || Compass;
              return (
                <motion.div
                  key={svc.id}
                  variants={itemVariants}
                  className="bg-card-light rounded-xl p-6 flex flex-col justify-between hover-lift"
                >
                  <div>
                    <div className="w-12 h-12 rounded-lg bg-[#F2F5F8] border border-gray-200 flex items-center justify-center text-[#102540] mb-4">
                      <Icon className="w-6 h-6 text-[#C89B3C]" />
                    </div>

                    <h3 className="font-heading font-bold text-lg text-[#102540] mb-2">
                      {svc.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-6">
                      {svc.shortDesc}
                    </p>
                  </div>

                  <Link
                    to={svc.path}
                    className="text-xs font-semibold text-[#102540] hover:text-[#C89B3C] flex items-center gap-1 transition-colors pt-3 border-t border-gray-100"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>

          <motion.div
            {...fadeInUp}
            className="mt-12 text-center"
          >
            <Link to="/services" className="btn-navy text-sm py-2.5 px-6">
              <span>View All 12 Services Details</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 4. PACKAGES PREVIEW */}
      <section className="py-20 bg-white border-y border-gray-200">
        <div className="container-custom">
          <motion.div
            {...fadeInUp}
            className="text-center max-w-3xl mx-auto mb-14"
          >
            <div className="text-xs uppercase font-bold tracking-wider text-[#C89B3C] mb-2">
              Structured Rate Chart
            </div>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#102540] mb-3">
              Clear, Tiered Construction Packages
            </h2>
            <p className="text-sm sm:text-base text-gray-600">
              Pick the tier that matches your scope. All rates are calculated per square foot of built-up area.
            </p>
            <div className="mt-3 inline-block bg-[#F2F5F8] px-3.5 py-1 rounded-md text-xs font-semibold text-[#102540] border border-gray-200">
              * All rates excluding GST — as applicable
            </div>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={viewportConfig}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch mb-12"
          >
            {packagesData.map((pkg) => (
              <motion.div
                key={pkg.id}
                variants={itemVariants}
                className={`rounded-2xl p-7 flex flex-col justify-between hover-lift ${pkg.popular
                  ? 'bg-white border-2 border-[#C89B3C] shadow-lg relative'
                  : 'bg-white border border-gray-200 shadow-sm'
                  }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#C89B3C] text-white text-[11px] font-bold uppercase tracking-wider px-3 py-0.5 rounded-full shadow">
                    Most Popular
                  </div>
                )}

                <div>
                  <div className="text-xs uppercase font-bold tracking-wider text-gray-500 mb-1">
                    {pkg.badge}
                  </div>
                  <h3 className="font-heading font-bold text-2xl text-[#102540] mb-2">
                    {pkg.name}
                  </h3>
                  <p className="text-xs text-gray-600 mb-6 leading-relaxed">
                    {pkg.tagline}
                  </p>

                  <div className="p-4 rounded-xl bg-[#F2F5F8] border border-gray-200 mb-6">
                    <div className="flex items-baseline gap-1">
                      <span className="font-heading font-extrabold text-3xl text-[#102540]">
                        ₹{pkg.rate.toLocaleString('en-IN')}
                      </span>
                      <span className="text-xs text-gray-500">/ sq.ft.</span>
                    </div>
                    <div className="text-[11px] text-[#C89B3C] font-semibold mt-0.5">
                      Excluding GST — as applicable
                    </div>
                  </div>

                  <div className="space-y-2.5 mb-6 text-xs text-gray-700">
                    <div className="font-semibold text-[#102540] text-xs uppercase tracking-wider pb-1 border-b border-gray-100">
                      Key Highlights:
                    </div>
                    {pkg.features.slice(0, 4).map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#C89B3C] shrink-0 mt-0.5" />
                        <span className="leading-snug">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <Link
                  to="/packages"
                  className={
                    pkg.popular
                      ? 'btn-gold w-full py-2.5 text-xs justify-center'
                      : 'btn-outline-navy w-full py-2.5 text-xs justify-center'
                  }
                >
                  View Full Package Details
                </Link>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            {...fadeInUp}
            className="text-center"
          >
            <Link to="/packages" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#102540] hover:text-[#C89B3C]">
              <span>Compare Full 40+ Material Specifications Table</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 5. "WHY AVBUILDTECH" (Values & Commitments + Real Photo) */}
      <section className="py-20 bg-[#F2F5F8]">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              {...fadeInUp}
              className="lg:col-span-6 space-y-6"
            >
              <div className="text-xs uppercase font-bold tracking-wider text-[#C89B3C]">
                Our Commitments
              </div>
              <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#102540]">
                Why Families & Property Owners Choose AVBUILDTECH
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed">
                Building a home is one of life’s biggest investments. We take the stress out of the process with structured accountability at every stage.
              </p>

              <div className="space-y-4 pt-2">
                <div className="bg-white p-4 rounded-xl border border-gray-200 flex items-start gap-3.5 shadow-sm hover-lift">
                  <FileText className="w-5 h-5 text-[#C89B3C] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-heading font-bold text-sm text-[#102540]">Transparent Bill of Quantities (BOQ)</h4>
                    <p className="text-xs text-gray-600 mt-0.5">Every quantity, brand, and rate is written down in your contract before work begins.</p>
                  </div>
                </div>

                <div className="bg-white p-4 rounded-xl border border-gray-200 flex items-start gap-3.5 shadow-sm hover-lift">
                  <ShieldCheck className="w-5 h-5 text-[#C89B3C] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-heading font-bold text-sm text-[#102540]">Quality Checked Materials</h4>
                    <p className="text-xs text-gray-600 mt-0.5">We strictly source ISI-certified TMT steel, first-class bricks, and branded cement.</p>
                  </div>
                </div>

                <div className="bg-white p-4 rounded-xl border border-gray-200 flex items-start gap-3.5 shadow-sm hover-lift">
                  <Clock className="w-5 h-5 text-[#C89B3C] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-heading font-bold text-sm text-[#102540]">On-Time Milestones</h4>
                    <p className="text-xs text-gray-600 mt-0.5">Clear stage-wise execution from foundation and RCC slabs to plaster and turnkey handover.</p>
                  </div>
                </div>

                <div className="bg-white p-4 rounded-xl border border-gray-200 flex items-start gap-3.5 shadow-sm hover-lift">
                  <Sparkles className="w-5 h-5 text-[#C89B3C] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-heading font-bold text-sm text-[#102540]">No Hidden Charges</h4>
                    <p className="text-xs text-gray-600 mt-0.5">Fixed per-sqft pricing with clearly agreed specifications for complete peace of mind.</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right side Real Construction Photo */}
            <motion.div
              {...imageReveal}
              className="lg:col-span-6"
            >
              <div className="rounded-2xl overflow-hidden shadow-md border border-gray-200 aspect-[4/3] bg-gray-100">
                <SafeImage
                  src={constructionSupervisionImg}
                  alt="Civil site engineers and construction supervisors conducting quality checks"
                  loading="lazy"
                  className="w-full h-full object-cover block"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 6. SERVICE AREA SECTION */}
      <section className="py-16 bg-white border-b border-gray-200">
        <div className="container-custom text-center max-w-3xl mx-auto">
          <motion.div
            {...fadeInUp}
          >
            <div className="text-xs uppercase font-bold tracking-wider text-[#C89B3C] mb-2">
              Coverage Area
            </div>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-[#102540] mb-4">
              Serving Prime Locations Across Central Uttar Pradesh
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 mb-8">
              Our construction logistics and site supervisors operate throughout the following regional hubs:
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={viewportConfig}
            className="grid grid-cols-2 sm:grid-cols-4 gap-4"
          >
            {[
              { name: 'Lucknow', desc: 'Urban, IIM Road, Gomti Nagar & Suburbs' },
              { name: 'Barabanki', desc: 'District & Surrounding Townships' },
              { name: 'Sitapur', desc: 'Sitapur Highway & Residential Hubs' },
              { name: 'Hardoi', desc: 'Hardoi Road & Adjacent Belts' }
            ].map((loc) => (
              <motion.div
                key={loc.name}
                variants={itemVariants}
                className="p-4 rounded-xl bg-[#F2F5F8] border border-gray-200 text-center hover-lift"
              >
                <MapPin className="w-5 h-5 text-[#C89B3C] mx-auto mb-1.5" />
                <h4 className="font-heading font-bold text-base text-[#102540]">{loc.name}</h4>
                <span className="text-[11px] text-gray-500">{loc.desc}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 7. TESTIMONIALS */}
      <section className="py-20 bg-[#F2F5F8]">
        <div className="container-custom">
          <motion.div
            {...fadeInUp}
            className="text-center max-w-2xl mx-auto mb-12"
          >
            <div className="text-xs uppercase font-bold tracking-wider text-[#C89B3C] mb-2">
              Client Feedback
            </div>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-[#102540] mb-2">
              What Homeowners Say
            </h2>
            <p className="text-xs sm:text-sm text-gray-600">
              Verified feedback from homeowners in Lucknow and neighboring districts.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={viewportConfig}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto"
          >
            {/* Testimonial Card 1 */}
            <motion.div
              variants={itemVariants}
              className="bg-white border border-gray-200 rounded-xl p-8 text-left shadow-sm flex flex-col justify-between hover-lift"
            >
              <Quote className="w-8 h-8 text-[#C89B3C]/40 mb-3" />
              <p className="text-sm text-gray-700 leading-relaxed italic mb-6">
                "AVBUILDTECH managed our turnkey villa construction with clear stage-wise billing and zero material compromises. The Bill of Quantities was accurate to the last detail."
              </p>
              <div className="pt-4 border-t border-gray-100">
                <div className="font-heading font-bold text-sm text-[#102540]">
                  Turnkey 3-Story Villa Handover
                </div>
                <div className="text-xs text-gray-500 font-medium">
                  Residential Client — IIM Road, Lucknow
                </div>
              </div>
            </motion.div>

            {/* Testimonial Card 2 */}
            <motion.div
              variants={itemVariants}
              className="bg-white border border-gray-200 rounded-xl p-8 text-left shadow-sm flex flex-col justify-between hover-lift"
            >
              <Quote className="w-8 h-8 text-[#C89B3C]/40 mb-3" />
              <p className="text-sm text-gray-700 leading-relaxed italic mb-6">
                "The modular kitchen and bedroom false ceiling finish surpassed our expectations. Dedicated on-site civil supervisors ensured everyday quality progress without delays."
              </p>
              <div className="pt-4 border-t border-gray-100">
                <div className="font-heading font-bold text-sm text-[#102540]">
                  Custom Interior & Superstructure Build
                </div>
                <div className="text-xs text-gray-500 font-medium">
                  Villa Owner — Barabanki District
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 8. FINAL CTA BANNER */}
      <section className="py-16 bg-[#102540] text-white">
        <motion.div
          {...fadeInUp}
          className="container-custom text-center max-w-3xl mx-auto space-y-6"
        >
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-white">
            Ready to build? <span className="text-[#C89B3C]">Let’s talk.</span>
          </h2>
          <p className="text-sm sm:text-base text-gray-300 max-w-xl mx-auto leading-relaxed">
            Get in touch with our engineering team for an on-site consultation, plot assessment, or custom Bill of Quantities estimate.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link to="/contact" className="btn-gold text-sm sm:text-base py-3 px-8">
              <span>Request a Quote</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <a
              href="tel:+919936357740"
              className="inline-flex items-center gap-2 bg-[#1A365D] hover:bg-[#234575] text-white px-6 py-3 rounded-lg text-sm font-semibold transition-colors border border-white/10"
            >
              <Phone className="w-4 h-4 text-[#C89B3C]" />
              <span>Call: +91 99363 57740</span>
            </a>

            <a
              href="https://wa.me/919450291020"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1EBE5D] text-white px-6 py-3 rounded-lg text-sm font-semibold transition-colors shadow"
            >
              <MessageSquare className="w-4 h-4" />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </motion.div>
      </section>
    </div>
  );
}

