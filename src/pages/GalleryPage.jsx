import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, MapPin } from 'lucide-react';
import { fadeInUp, containerVariants, itemVariants, viewportConfig } from '../utils/animations';
import schoolCampusImg from '../assets/school_campus_infrastructure.jpg';

const CATEGORIES = ['All Projects', 'Residential Elevations', 'Interiors & Kitchens', 'Commercial & Institutional'];

const GALLERY_ITEMS = [
  {
    id: 1,
    category: 'Residential Elevations',
    title: 'Modern 2-Story Villa Elevation',
    location: 'IIM Road, Lucknow',
    image: 'https://images.unsplash.com/photo-1758448756207-54505680d130?auto=format&fit=crop&w=1200&q=75',
    alt: 'Modern 2-story luxury residential villa elevation with exterior spotlights'
  },
  {
    id: 2,
    category: 'Residential Elevations',
    title: 'Contemporary Duplex Residence',
    location: 'Gomti Nagar Extension, Lucknow',
    image: 'https://images.unsplash.com/photo-1647360690087-6047c4a4be8d?auto=format&fit=crop&w=1200&q=75',
    alt: 'Contemporary architectural duplex residence with clean facade'
  },
  {
    id: 3,
    category: 'Interiors & Kitchens',
    title: 'Modular Kitchen & Quartz Island',
    location: 'Aliganj, Lucknow',
    image: 'https://images.unsplash.com/photo-1770135878277-73e589248b43?auto=format&fit=crop&w=1200&q=75',
    alt: 'Factory-finished modern modular kitchen with quartz island countertop'
  },
  {
    id: 4,
    category: 'Interiors & Kitchens',
    title: 'Master Bedroom Wardrobe & LED False Ceiling',
    location: 'Barabanki District',
    image: 'https://images.unsplash.com/photo-1786455587877-d8aa522fa799?auto=format&fit=crop&w=1200&q=75',
    alt: 'Floor-to-ceiling bedroom sliding wardrobe and ambient LED false ceiling'
  },
  {
    id: 5,
    category: 'Residential Elevations',
    title: 'Turnkey Luxury Villa Handover',
    location: 'Sitapur Road, Lucknow',
    image: 'https://images.unsplash.com/photo-1761347604632-944c4400093a?auto=format&fit=crop&w=1200&q=75',
    alt: 'Completed luxury residential villa with landscaping and driveway'
  },
  {
    id: 6,
    category: 'Commercial & Institutional',
    title: 'School Campus & Educational Wing',
    location: 'Hardoi Road, Lucknow',
    image: schoolCampusImg,
    alt: 'Modern educational school campus building and contemporary institutional infrastructure'
  },
  {
    id: 7,
    category: 'Interiors & Kitchens',
    title: 'Living Room POP Paneling & Cove Lighting',
    location: 'Indira Nagar, Lucknow',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=75',
    alt: 'Modern living room decorative wall paneling, false ceiling, and cove lighting'
  },
  {
    id: 8,
    category: 'Commercial & Institutional',
    title: 'Healthcare Clinic Partitioning Fitout',
    location: 'Prabhand Nagar, Lucknow',
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=75',
    alt: 'Hospital and clinic interior consulting rooms and hygienic flooring'
  },
  {
    id: 9,
    category: 'Residential Elevations',
    title: 'Classic Brick & Structural RCC Frame',
    location: 'Barabanki',
    image: 'https://images.unsplash.com/photo-1722827908823-823af0bd191f?auto=format&fit=crop&w=1200&q=75',
    alt: 'First-class kiln red brick masonry and structural column framework'
  },
];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState('All Projects');

  const filteredItems = GALLERY_ITEMS.filter((item) =>
    activeCategory === 'All Projects' ? true : item.category === activeCategory
  );

  return (
    <div className="bg-[#FAFAFA] text-[#2A2F36]">
      {/* Header */}
      <section className="py-14 md:py-20 bg-[#F2F5F8] border-b border-gray-200">
        <motion.div
          {...fadeInUp}
          className="container-custom text-center max-w-3xl mx-auto"
        >
          <div className="text-xs uppercase font-bold tracking-wider text-[#C89B3C] mb-2">
            Project Showcase
          </div>
          <h1 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl text-[#102540] mb-4">
            Construction & Interior Gallery
          </h1>
          <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
            Explore our architectural showcase of turnkey villas, factory modular kitchens, and structural commercial projects across Uttar Pradesh.
          </p>
        </motion.div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 bg-white border-b border-gray-200">
        <div className="container-custom">
          {/* Category Filter */}
          <motion.div
            {...fadeInUp}
            className="flex flex-wrap justify-center gap-2.5 mb-12"
          >
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all border ${
                  activeCategory === cat
                    ? 'bg-[#102540] border-[#102540] text-white shadow-sm'
                    : 'bg-[#F2F5F8] border-gray-200 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>

          {/* Grid */}
          <motion.div
            key={activeCategory}
            variants={containerVariants}
            initial="hidden"
            animate="show"
            viewport={viewportConfig}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                variants={itemVariants}
                className="bg-[#FAFAFA] border border-gray-200 rounded-2xl overflow-hidden flex flex-col justify-between hover:shadow-lg transition-all duration-300 group hover-lift"
              >
                {/* Real Project Image */}
                <div className="aspect-[4/3] bg-gray-100 overflow-hidden relative">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    className="w-full h-full object-cover block group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-[#102540]/80 backdrop-blur-sm text-white text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded">
                    {item.category}
                  </div>
                </div>

                {/* Card Info */}
                <div className="p-6">
                  <h3 className="font-heading font-bold text-base text-[#102540] mb-1.5 group-hover:text-[#C89B3C] transition-colors">
                    {item.title}
                  </h3>
                  <div className="flex items-center gap-1.5 text-xs text-gray-500">
                    <MapPin className="w-3.5 h-3.5 text-[#C89B3C]" />
                    <span>{item.location}</span>
                  </div>
                </div>
              </motion.div>
            ))}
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
            Want to Build a Home Like This?
          </h3>
          <p className="text-xs sm:text-sm text-gray-300">
            Reach out to schedule an in-person site review and receive a customized 3D elevation concept.
          </p>
          <div className="pt-2">
            <Link to="/contact" className="btn-gold py-2.5 px-6 text-sm">
              <span>Start Your Project</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
