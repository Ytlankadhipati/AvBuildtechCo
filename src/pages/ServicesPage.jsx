import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { servicesData } from '../data/servicesData';
import {
  Pickaxe,
  Building2,
  Users,
  Compass,
  Flame,
  Truck,
  Paintbrush,
  Sparkles,
  Sun,
  GraduationCap,
  Hospital,
  Boxes,
  ArrowRight,
  CheckCircle2
} from 'lucide-react';
import { fadeInUp, containerVariants, itemVariants, viewportConfig } from '../utils/animations';
import SafeImage from '../components/SafeImage';
import SEO from '../components/SEO';

const SERVICE_ICONS = {
  'excavation': Pickaxe,
  'architectural-design': Compass,
  'turnkey-construction': Building2,
  'manpower-staff': Users,
  'bhumi-pujan': Flame,
  'crane-services': Truck,
  'painting-finishing': Paintbrush,
  'modular-kitchen-interior': Sparkles,
  'solar-installation': Sun,
  'schools': GraduationCap,
  'hospitals': Hospital,
  'materials-supply': Boxes
};

export default function ServicesPage() {
  return (
    <div className="bg-[#FAFAFA] text-[#2A2F36]">
      <SEO
        title="Civil Construction & Engineering Services in Lucknow | AVBUILDTECH"
        description="Explore AVBUILDTECH's 12+ construction services in Lucknow: architectural design, excavation, crane service, modular kitchen, solar rooftop & institutional building."
        canonicalPath="/services"
        keywords="construction services Lucknow, architectural design, earthwork excavation, crane rental Lucknow, modular kitchen, solar installation, building contractors"
        breadcrumbs={[
          { name: 'Home', item: '/' },
          { name: 'Services', item: '/services' }
        ]}
      />
      {/* Header */}
      <section className="py-14 md:py-20 bg-[#F2F5F8] border-b border-gray-200">
        <motion.div
          {...fadeInUp}
          className="container-custom text-center max-w-3xl mx-auto"
        >
          <div className="text-xs uppercase font-bold tracking-wider text-[#C89B3C] mb-2">
            Engineering & Contracting Capabilities
          </div>
          <h1 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl text-[#102540] mb-4">
            Our Complete Service Portfolio
          </h1>
          <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
            From plot excavation and architectural blueprints to full turnkey home handovers and specialized institutional spaces in Lucknow, Barabanki, Sitapur, and Hardoi.
          </p>
        </motion.div>
      </section>

      {/* 12 Services Grid */}
      <section className="py-16 bg-white border-b border-gray-200">
        <div className="container-custom">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={viewportConfig}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {servicesData.map((service) => {
              const IconComponent = SERVICE_ICONS[service.id] || Building2;
              return (
                <motion.div
                  key={service.id}
                  variants={itemVariants}
                  className="bg-[#F2F5F8] border border-gray-200 rounded-2xl overflow-hidden flex flex-col justify-between hover-lift shadow-sm group"
                >
                  {/* Service Photo */}
                  <div className="aspect-[16/9] bg-gray-100 overflow-hidden relative">
                    <SafeImage
                      src={service.image}
                      fallback={service.fallbackImage}
                      alt={service.imageAlt || service.title}
                      loading="lazy"
                      className="w-full h-full object-cover block group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  {/* Card Content */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="w-10 h-10 rounded-lg bg-white border border-gray-200 flex items-center justify-center text-[#C89B3C] mb-3">
                        <IconComponent className="w-5 h-5" />
                      </div>

                      <h2 className="font-heading font-bold text-lg text-[#102540] mb-2 group-hover:text-[#C89B3C] transition-colors">
                        {service.title}
                      </h2>
                      <p className="text-xs sm:text-sm text-gray-600 mb-4 leading-relaxed">
                        {service.shortDesc}
                      </p>

                      <div className="space-y-1.5 mb-6">
                        {service.includes.slice(0, 3).map((item, i) => (
                          <div key={i} className="flex items-start gap-2 text-xs text-gray-700">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#C89B3C] shrink-0 mt-0.5" />
                            <span className="line-clamp-1">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <Link
                        to={service.path}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#102540] group-hover:text-[#C89B3C] transition-colors"
                      >
                        <span>Learn More & Scope Details</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Callout */}
          <motion.div
            {...fadeInUp}
            className="mt-14 p-8 rounded-2xl bg-[#102540] text-white flex flex-col md:flex-row items-center justify-between gap-6"
          >
            <div>
              <h3 className="font-heading font-bold text-xl text-white mb-1">
                Need a Custom Multidisciplinary Solution?
              </h3>
              <p className="text-xs sm:text-sm text-gray-300">
                We bundle earthwork, architectural planning, civil superstructure, and interiors under a single turnkey contract.
              </p>
            </div>
            <Link to="/contact" className="btn-gold text-xs sm:text-sm py-2.5 px-6 shrink-0">
              <span>Talk to Our Engineers</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
