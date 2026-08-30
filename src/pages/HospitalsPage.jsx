import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Hospital, ArrowRight } from 'lucide-react';
import { fadeInUp, containerVariants, itemVariants, imageReveal, viewportConfig } from '../utils/animations';
import hospitalImg from '../assets/hospital_healthcare_construction.jpg';
import constructionSupervisionImg from '../assets/construction_supervision_quality.jpg';
import SafeImage from '../components/SafeImage';
import SEO from '../components/SEO';

export default function HospitalsPage() {
  const hospitalFeatures = [
    {
      title: 'OPD Consultation & Diagnostic Layouts',
      desc: 'Optimized spatial planning for outpatient departments, sample collection bays, registration counters, and sound-isolated consultation rooms.'
    },
    {
      title: 'Concealed Medical Gas Pipeline Conduiting',
      desc: 'Dedicated vertical and ceiling trunking pathways prepared for oxygen, vacuum, and medical air piping before wall finishing.'
    },
    {
      title: 'Stretcher & Wheelchair Accessible Ramps',
      desc: 'Gentle gradient entrance and multi-floor ramps with continuous non-slip flooring and heavy-duty stainless steel grab rails.'
    },
    {
      title: 'Hygienic & Anti-Bacterial Surface Finishes',
      desc: 'Seamless vinyl flooring, smooth washable wall coatings, and sanitary coving at wall-floor intersections to prevent dust traps.'
    },
    {
      title: 'Emergency Power & High-Capacity Electricals',
      desc: 'Dual-circuit electrical distribution with provision for automatic diesel generator (DG) transfer and uninterrupted power supply (UPS) banks.'
    },
    {
      title: 'IPD Inpatient Wards & Nursing Stations',
      desc: 'Comfortable patient room partitions, centralized nurse call conduit routing, and attached hygienic bathroom layouts.'
    }
  ];

  return (
    <div className="bg-[#FAFAFA] text-[#2A2F36]">
      <SEO
        title="Hospital & Healthcare Facility Construction | AVBUILDTECH Lucknow"
        description="Specialized hospital, clinic & healthcare facility construction in Lucknow. Cleanroom finishes, medical gas conduits, OPD wards & ramps. Request a project proposal."
        canonicalPath="/hospitals"
        keywords="hospital construction Lucknow, healthcare infrastructure contractors, clinic builders Lucknow, nursing home construction, medical civil contractors"
        breadcrumbs={[
          { name: 'Home', item: '/' },
          { name: 'Hospital Construction', item: '/hospitals' }
        ]}
      />
      {/* Header */}
      <section className="py-14 md:py-20 bg-[#F2F5F8] border-b border-gray-200">
        <motion.div
          {...fadeInUp}
          className="container-custom text-center max-w-3xl mx-auto"
        >
          <div className="text-xs uppercase font-bold tracking-wider text-[#C89B3C] mb-2">
            Healthcare Infrastructure
          </div>
          <h1 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl text-[#102540] mb-4">
            Construction & Interiors for Hospitals & Clinics
          </h1>
          <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
            Specialized civil construction, clinical partitioning, and MEP infrastructure designed for nursing homes, diagnostic centers, and multi-specialty hospitals in Uttar Pradesh.
          </p>
        </motion.div>
      </section>

      {/* Scope Grid */}
      <section className="py-16 bg-white border-b border-gray-200">
        <div className="container-custom">
          <motion.div
            {...fadeInUp}
            className="text-center max-w-2xl mx-auto mb-12"
          >
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-[#102540] mb-3">
              Clinical & Healthcare Engineering Focus
            </h2>
            <p className="text-xs sm:text-sm text-gray-600">
              Healthcare buildings require strict hygiene compliance, heavy utility conduits, and smooth patient circulation.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={viewportConfig}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {hospitalFeatures.map((feat, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                className="bg-[#F2F5F8] border border-gray-200 rounded-xl p-6 flex flex-col justify-between hover-lift"
              >
                <div>
                  <div className="w-10 h-10 rounded-lg bg-white border border-gray-200 flex items-center justify-center text-[#C89B3C] mb-4">
                    <Hospital className="w-5 h-5" />
                  </div>
                  <h3 className="font-heading font-bold text-base text-[#102540] mb-2">
                    {feat.title}
                  </h3>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    {feat.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Real Healthcare Facility Photo */}
          <motion.div
            {...imageReveal}
            className="mt-12 max-w-3xl mx-auto"
          >
            <div className="rounded-2xl overflow-hidden shadow-md border border-gray-200 aspect-[16/9] bg-gray-100">
              <SafeImage
                src={hospitalImg}
                fallback={constructionSupervisionImg}
                alt="Modern hospital OPD corridor interior construction with nursing station and clinical fit-out"
                className="w-full h-full object-cover block"
                fetchPriority="high"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 bg-[#102540] text-white text-center">
        <motion.div
          {...fadeInUp}
          className="container-custom max-w-2xl mx-auto space-y-4"
        >
          <h3 className="font-heading font-bold text-2xl sm:text-3xl">
            Planning a Healthcare Facility in Lucknow?
          </h3>
          <p className="text-xs sm:text-sm text-gray-300">
            Contact our engineering desk for structural drawings, MEP conduit planning, and customized healthcare construction proposals.
          </p>
          <div className="pt-2 flex justify-center gap-4">
            <Link to="/contact" className="btn-gold py-2.5 px-6 text-sm">
              <span>Request Healthcare Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
