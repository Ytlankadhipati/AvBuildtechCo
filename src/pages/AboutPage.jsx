import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShieldCheck, Target, HeartHandshake, MapPin, ArrowRight } from 'lucide-react';
import { fadeInUp, containerVariants, itemVariants, imageReveal, viewportConfig } from '../utils/animations';
import consultancyImg from '../assets/architectural_blueprint_consultancy.jpg';
import SafeImage from '../components/SafeImage';
import SEO, { BASE_LOCAL_BUSINESS_SCHEMA } from '../components/SEO';

export default function AboutPage() {
  return (
    <div className="bg-[#FAFAFA] text-[#2A2F36]">
      <SEO
        title="About AVBUILDTECH | Top Building Contractors in Lucknow"
        description="Discover AVBUILDTECH's mission, civil engineering standards, and turnkey construction packages in Lucknow, Barabanki & Sitapur. Build with transparent pricing."
        canonicalPath="/about"
        keywords="about AVBUILDTECH, construction company Lucknow, civil contractors Lucknow, turnkey house builders, building contractors IIM Road"
        breadcrumbs={[
          { name: 'Home', item: '/' },
          { name: 'About Us', item: '/about' }
        ]}
        schema={BASE_LOCAL_BUSINESS_SCHEMA}
      />
      {/* Page Header */}
      <section className="py-14 md:py-20 bg-[#F2F5F8] border-b border-gray-200">
        <motion.div
          {...fadeInUp}
          className="container-custom text-center max-w-3xl mx-auto"
        >
          <div className="text-xs uppercase font-bold tracking-wider text-[#C89B3C] mb-2">
            About AVBUILDTECH
          </div>
          <h1 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl text-[#102540] mb-4">
            Building Spaces. Creating Legacies.
          </h1>
          <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
            Headquartered in Lucknow, AVBUILDTECH delivers full-cycle turnkey residential construction, commercial facilities, and modular interiors with unwavering transparency.
          </p>
        </motion.div>
      </section>

      {/* Main Content */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              {...fadeInUp}
              className="lg:col-span-6 space-y-5"
            >
              <div className="text-xs uppercase font-bold tracking-wider text-[#C89B3C]">
                Our Philosophy
              </div>
              <h2 className="font-heading font-bold text-2xl sm:text-3xl text-[#102540]">
                Engineering Integrity Meets Transparent Execution
              </h2>
              <p className="text-sm text-gray-700 leading-relaxed">
                At AVBUILDTECH, we recognized that the traditional construction process was fraught with unexpected cost escalations, ambiguous material substitutions, and lack of accountability.
              </p>
              <p className="text-sm text-gray-700 leading-relaxed">
                We re-engineered the process by offering clear, pre-defined construction tiers — <strong>Silver (₹1,199/sqft)</strong>, <strong>Gold (₹1,799/sqft)</strong>, and <strong>Diamond (₹1,999/sqft)</strong>. Every client receives an exhaustive, line-item Bill of Quantities (BOQ) with certified brands clearly specified before a single brick is laid.
              </p>

              <div className="pt-3 flex flex-wrap gap-4">
                <div className="bg-[#F2F5F8] p-3 rounded-lg border border-gray-200 text-xs text-gray-600">
                  <strong className="text-[#102540] block">Specialization:</strong>
                  Turnkey Homes & Interiors
                </div>
                <div className="bg-[#F2F5F8] p-3 rounded-lg border border-gray-200 text-xs text-gray-600">
                  <strong className="text-[#102540] block">Site Supervision:</strong>
                  Dedicated Civil Engineers
                </div>
                <div className="bg-[#F2F5F8] p-3 rounded-lg border border-gray-200 text-xs text-gray-600">
                  <strong className="text-[#102540] block">Headquarters:</strong>
                  IIM Road, Lucknow
                </div>
              </div>
            </motion.div>

            {/* Right Real Team Photo */}
            <motion.div
              {...imageReveal}
              className="lg:col-span-6"
            >
              <div className="rounded-2xl overflow-hidden shadow-md border border-gray-200 aspect-[4/3] bg-gray-100">
                <SafeImage
                  src={consultancyImg}
                  alt="AVBUILDTECH engineering and architecture team reviewing construction blueprints"
                  className="w-full h-full object-cover block"
                  fetchPriority="high"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 md:py-20 bg-[#F2F5F8] border-y border-gray-200">
        <div className="container-custom">
          <motion.div
            {...fadeInUp}
            className="text-center max-w-2xl mx-auto mb-12"
          >
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-[#102540] mb-3">
              Our Core Principles
            </h2>
            <p className="text-xs sm:text-sm text-gray-600">
              The fundamental standards that guide our on-site supervisors, procurement, and client relationships.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={viewportConfig}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            <motion.div variants={itemVariants} className="bg-white p-7 rounded-xl border border-gray-200 shadow-sm hover-lift">
              <div className="w-12 h-12 rounded-lg bg-[#F2F5F8] flex items-center justify-center text-[#C89B3C] mb-4">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-bold text-lg text-[#102540] mb-2">
                Uncompromising Quality
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                We only source ISI-certified TMT steel, first-class kiln bricks, and tested cement grades. Structural integrity is never compromised.
              </p>
            </motion.div>

            <motion.div variants={itemVariants} className="bg-white p-7 rounded-xl border border-gray-200 shadow-sm hover-lift">
              <div className="w-12 h-12 rounded-lg bg-[#F2F5F8] flex items-center justify-center text-[#C89B3C] mb-4">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-bold text-lg text-[#102540] mb-2">
                Total Transparency
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                Every measurement and material specification is documented in writing. No hidden costs, no surprise billings at project completion.
              </p>
            </motion.div>

            <motion.div variants={itemVariants} className="bg-white p-7 rounded-xl border border-gray-200 shadow-sm hover-lift">
              <div className="w-12 h-12 rounded-lg bg-[#F2F5F8] flex items-center justify-center text-[#C89B3C] mb-4">
                <HeartHandshake className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-bold text-lg text-[#102540] mb-2">
                On-Time Milestone Delivery
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                Disciplined project scheduling ensures foundation, RCC slab casting, brickwork, and finishing progress smoothly without idle site days.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Service Area */}
      <section className="py-16 bg-white border-b border-gray-200">
        <div className="container-custom text-center max-w-3xl mx-auto">
          <motion.div {...fadeInUp}>
            <div className="text-xs uppercase font-bold tracking-wider text-[#C89B3C] mb-2">
              Regional Presence
            </div>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-[#102540] mb-4">
              Where We Operate
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 mb-8 leading-relaxed">
              Our construction crews, machinery, and material supply networks operate actively across:
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={viewportConfig}
            className="grid grid-cols-2 sm:grid-cols-4 gap-4"
          >
            {['Lucknow', 'Barabanki', 'Sitapur', 'Hardoi'].map((c) => (
              <motion.div
                key={c}
                variants={itemVariants}
                className="p-4 rounded-xl bg-[#F2F5F8] border border-gray-200 hover-lift"
              >
                <MapPin className="w-5 h-5 text-[#C89B3C] mx-auto mb-1" />
                <span className="font-heading font-bold text-sm text-[#102540] block">{c}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-14 bg-[#102540] text-white text-center">
        <motion.div
          {...fadeInUp}
          className="container-custom max-w-2xl mx-auto space-y-4"
        >
          <h3 className="font-heading font-bold text-2xl sm:text-3xl">
            Discuss Your Construction Plans With Us
          </h3>
          <p className="text-xs sm:text-sm text-gray-300">
            Book an appointment with our civil engineers to review your plot and explore our turnkey packages.
          </p>
          <div className="pt-2">
            <Link to="/contact" className="btn-gold py-2.5 px-6 text-sm">
              <span>Contact Us Today</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}

