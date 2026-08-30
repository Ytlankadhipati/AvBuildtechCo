import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { servicesData } from '../data/servicesData';
import { CheckCircle2, ArrowRight, Phone, MessageSquare, ArrowLeft } from 'lucide-react';
import { fadeInUp, containerVariants, itemVariants, imageReveal, viewportConfig } from '../utils/animations';

import SafeImage from '../components/SafeImage';
import SEO from '../components/SEO';

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const service = servicesData.find((s) => s.slug === slug);

  // If service has dedicated route (e.g. schools, hospitals), redirect to it
  if (service?.isDedicated && service.path !== `/services/${slug}`) {
    return <Navigate to={service.path} replace />;
  }

  if (!service) {
    return (
      <div className="py-20 text-center container-custom">
        <SEO
          title="Service Not Found | AVBUILDTECH Lucknow"
          description="The requested construction service could not be located. Explore AVBUILDTECH's full civil engineering and interior design services in Lucknow."
          canonicalPath="/services"
        />
        <h2 className="text-2xl font-bold text-[#102540] mb-4">Service Not Found</h2>
        <p className="text-gray-600 mb-6">The service requested could not be located.</p>
        <Link to="/services" className="btn-navy">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Services</span>
        </Link>
      </div>
    );
  }

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.shortDesc,
    provider: {
      '@type': 'LocalBusiness',
      name: 'AVBUILDTECH',
      telephone: '+919936357740',
      url: 'https://avbuildtech.in'
    },
    areaServed: [
      { '@type': 'City', name: 'Lucknow' },
      { '@type': 'AdministrativeArea', name: 'Barabanki' },
      { '@type': 'AdministrativeArea', name: 'Sitapur' },
      { '@type': 'AdministrativeArea', name: 'Hardoi' }
    ]
  };

  const seoTitle = `${service.title} in Lucknow | AVBUILDTECH`;
  const seoDescription = `${service.shortDesc} Professional civil engineering execution in Lucknow, Barabanki & Sitapur. Contact AVBUILDTECH for custom estimates.`;

  return (
    <div className="bg-[#FAFAFA] text-[#2A2F36]">
      <SEO
        title={seoTitle}
        description={seoDescription}
        canonicalPath={`/services/${service.slug}`}
        keywords={`${service.title}, ${service.title} Lucknow, AVBUILDTECH services, civil contractors Lucknow, construction Barabanki Sitapur`}
        ogType="article"
        breadcrumbs={[
          { name: 'Home', item: '/' },
          { name: 'Services', item: '/services' },
          { name: service.title, item: `/services/${service.slug}` }
        ]}
        schema={serviceSchema}
      />
      {/* Breadcrumb & Header */}
      <section className="py-12 md:py-16 bg-[#F2F5F8] border-b border-gray-200">
        <motion.div
          {...fadeInUp}
          className="container-custom max-w-4xl mx-auto"
        >
          <Link
            to="/services"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#C89B3C] hover:underline mb-4"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Services</span>
          </Link>
          <h1 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl text-[#102540] mb-4">
            {service.title}
          </h1>
          <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
            {service.shortDesc}
          </p>
        </motion.div>
      </section>

      {/* Main Content & Real Service Photo */}
      <section className="py-16 bg-white border-b border-gray-200">
        <div className="container-custom max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
            {/* Left Column: Scope Details */}
            <motion.div
              {...fadeInUp}
              className="md:col-span-7 space-y-6"
            >
              <div>
                <h2 className="font-heading font-bold text-2xl text-[#102540] mb-3">
                  Scope of Work & Deliverables
                </h2>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Our {service.title} service is carried out under the direct oversight of experienced site engineers, ensuring rigorous quality checks, adherence to building codes, and on-schedule execution.
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="font-heading font-semibold text-base text-[#102540]">
                  What's Included:
                </h3>
                <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  whileInView="show"
                  viewport={viewportConfig}
                  className="space-y-2.5"
                >
                  {service.includes.map((inc, i) => (
                    <motion.div
                      key={i}
                      variants={itemVariants}
                      className="p-3.5 rounded-xl bg-[#F2F5F8] border border-gray-200 flex items-start gap-3 hover-lift"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#C89B3C] shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm text-gray-700">{inc}</span>
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            </motion.div>

            {/* Right Column: Photo & Action Card */}
            <motion.div
              {...imageReveal}
              className="md:col-span-5 space-y-6"
            >
              {/* Real Service Image */}
              <div className="rounded-2xl overflow-hidden shadow-md border border-gray-200 aspect-[4/3] bg-gray-100">
                <SafeImage
                  src={service.image}
                  fallback={service.fallbackImage}
                  alt={service.imageAlt || service.title}
                  className="w-full h-full object-cover block"
                  fetchPriority="high"
                />
              </div>

              {/* Quick Action Card */}
              <div className="bg-[#102540] text-white p-6 rounded-2xl space-y-4 shadow-md hover-lift">
                <h3 className="font-heading font-bold text-lg text-white">
                  Get a Quote for This Service
                </h3>
                <p className="text-xs text-gray-300 leading-relaxed">
                  Contact our engineering desk for custom pricing, site inspection, or equipment scheduling.
                </p>

                <div className="space-y-2.5 pt-1">
                  <Link
                    to="/contact"
                    className="btn-gold w-full text-xs py-2.5 justify-center"
                  >
                    <span>Request Service Estimate</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>

                  <a
                    href="https://wa.me/919450291020"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1EBE5D] text-white w-full py-2.5 rounded-lg text-xs font-semibold transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Inquire on WhatsApp</span>
                  </a>

                  <a
                    href="tel:+919936357740"
                    className="flex items-center justify-center gap-2 bg-[#1A365D] hover:bg-[#234575] text-white w-full py-2.5 rounded-lg text-xs font-semibold transition-colors border border-white/10"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#C89B3C]" />
                    <span>Call: +91 99363 57740</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
