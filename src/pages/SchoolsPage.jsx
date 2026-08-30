import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { GraduationCap, ArrowRight } from 'lucide-react';
import { fadeInUp, containerVariants, itemVariants, imageReveal, viewportConfig } from '../utils/animations';
import schoolCampusImg from '../assets/school_campus_infrastructure.jpg';
import SafeImage from '../components/SafeImage';
import SEO from '../components/SEO';

export default function SchoolsPage() {
  const schoolFeatures = [
    {
      title: 'Spacious & Naturally Ventilated Classrooms',
      desc: 'Large structural grid layouts designed to maximize daylight, acoustic separation, and comfortable airflow for students.'
    },
    {
      title: 'Wide Corridors & Safety Railings',
      desc: 'Heavy-gauge MS/SS staircase and balcony railings built to safe heights, paired with wide unobstructed corridors for emergency egress.'
    },
    {
      title: 'Science & Computer Laboratory Infrastructure',
      desc: 'Dedicated plumbing drainage, chemical-resistant counter provisions, concealed gas lines, and multi-circuit electrical routing.'
    },
    {
      title: 'Heavy-Duty & Low-Maintenance Flooring',
      desc: 'High-traffic commercial vitrified tiles or polished kota stone flooring designed for durability and ease of daily cleaning.'
    },
    {
      title: 'Administrative Wings & Library Layouts',
      desc: 'Quiet acoustic ceiling treatments, modular principal cabins, staff rooms, and secure fee counter partitions.'
    },
    {
      title: 'Boundary Walls & Campus Gate Infrastructure',
      desc: 'Reinforced perimeter brick boundary walls, heavy vehicular security gates, and guardhouse civil construction.'
    }
  ];

  return (
    <div className="bg-[#FAFAFA] text-[#2A2F36]">
      <SEO
        title="School Construction Contractors in Lucknow, Barabanki & Sitapur | AVBUILDTECH"
        description="Expert institutional and school building construction in Lucknow. Classroom wings, laboratory blocks, campus boundary walls & sports grounds. Contact our team."
        canonicalPath="/schools"
        keywords="school construction Lucknow, institutional contractors Lucknow, educational building construction, college campus builders, Barabanki school contractors"
        breadcrumbs={[
          { name: 'Home', item: '/' },
          { name: 'School Construction', item: '/schools' }
        ]}
      />
      {/* Header */}
      <section className="py-14 md:py-20 bg-[#F2F5F8] border-b border-gray-200">
        <motion.div
          {...fadeInUp}
          className="container-custom text-center max-w-3xl mx-auto"
        >
          <div className="text-xs uppercase font-bold tracking-wider text-[#C89B3C] mb-2">
            Institutional Construction
          </div>
          <h1 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl text-[#102540] mb-4">
            Construction & Interiors for Schools
          </h1>
          <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
            Safe, durable, and well-ventilated educational spaces engineered for schools, colleges, and training institutes across Lucknow and surrounding districts.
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
              Key Structural & Finishing Considerations
            </h2>
            <p className="text-xs sm:text-sm text-gray-600">
              We focus on safety, durability, and practical layouts tailored to high-density student environments.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={viewportConfig}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {schoolFeatures.map((feat, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                className="bg-[#F2F5F8] border border-gray-200 rounded-xl p-6 flex flex-col justify-between hover-lift"
              >
                <div>
                  <div className="w-10 h-10 rounded-lg bg-white border border-gray-200 flex items-center justify-center text-[#C89B3C] mb-4">
                    <GraduationCap className="w-5 h-5" />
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

          {/* Real Modern School Building Photo */}
          <motion.div
            {...imageReveal}
            className="mt-12 max-w-4xl mx-auto"
          >
            <div className="rounded-2xl overflow-hidden shadow-md border border-gray-200 aspect-[16/9] bg-gray-100">
              <SafeImage
                src={schoolCampusImg}
                alt="Modern educational school campus and college building infrastructure"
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
            Planning a School or College Project?
          </h3>
          <p className="text-xs sm:text-sm text-gray-300">
            Speak with our institutional engineering team to evaluate site requirements, architectural drawings, and phased construction timelines.
          </p>
          <div className="pt-2 flex justify-center gap-4">
            <Link to="/contact" className="btn-gold py-2.5 px-6 text-sm">
              <span>Get an Institutional Estimate</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
