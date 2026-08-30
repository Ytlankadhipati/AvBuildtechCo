import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, MapPin } from 'lucide-react';
import { fadeInUp, containerVariants, itemVariants, viewportConfig } from '../utils/animations';
import schoolCampusImg from '../assets/school_campus_infrastructure.jpg';
import heroVillaWideImg from '../assets/hero_architectural_villa_wide.jpg';
import heroVillaImg from '../assets/hero_architectural_villa.jpg';
import interiorModularKitchenImg from '../assets/interior_modular_kitchen.jpg';
import constructionSupervisionImg from '../assets/construction_supervision_quality.jpg';
import excavationImg from '../assets/excavation_earthwork.jpg';
import craneServicesImg from '../assets/crane_equipment_hoist.jpg';
import bhumiPujanImg from '../assets/bhumi_pujan_ceremony.jpg';
import consultancyImg from '../assets/architectural_blueprint_consultancy.jpg';
import SafeImage from '../components/SafeImage';
import SEO from '../components/SEO';

const CATEGORIES = ['All Projects', 'Residential Elevations', 'Interiors & Kitchens', 'Commercial & Institutional'];

const GALLERY_ITEMS = [
  {
    id: 1,
    category: 'Residential Elevations',
    title: 'Modern 3-Story Luxury Villa',
    location: 'IIM Road, Lucknow',
    image: heroVillaWideImg,
    fallback: heroVillaImg,
    alt: 'Modern luxury residential villa elevation with cantilevered balconies'
  },
  {
    id: 2,
    category: 'Residential Elevations',
    title: 'Contemporary Duplex Residence',
    location: 'Gomti Nagar Extension, Lucknow',
    image: heroVillaImg,
    fallback: heroVillaWideImg,
    alt: 'Contemporary architectural duplex residence with clean facade'
  },
  {
    id: 3,
    category: 'Interiors & Kitchens',
    title: 'Modular Kitchen & Quartz Island',
    location: 'Aliganj, Lucknow',
    image: interiorModularKitchenImg,
    fallback: heroVillaImg,
    alt: 'Factory-finished modern modular kitchen with quartz island countertop'
  },
  {
    id: 4,
    category: 'Commercial & Institutional',
    title: 'Dedicated Site Quality Engineering',
    location: 'Barabanki District',
    image: constructionSupervisionImg,
    fallback: excavationImg,
    alt: 'Civil site engineers and supervisors conducting quality checks'
  },
  {
    id: 5,
    category: 'Commercial & Institutional',
    title: 'Heavy Foundation Earthwork',
    location: 'Sitapur Road, Lucknow',
    image: excavationImg,
    fallback: craneServicesImg,
    alt: 'Hydraulic excavator foundation trenching and earthwork'
  },
  {
    id: 6,
    category: 'Commercial & Institutional',
    title: 'School Campus & Educational Wing',
    location: 'Hardoi Road, Lucknow',
    image: schoolCampusImg,
    fallback: heroVillaWideImg,
    alt: 'Modern educational school campus building and contemporary institutional infrastructure'
  },
  {
    id: 7,
    category: 'Commercial & Institutional',
    title: 'Heavy Crane & Hoist Operations',
    location: 'Indira Nagar, Lucknow',
    image: craneServicesImg,
    fallback: excavationImg,
    alt: 'Heavy mobile crane and material hoist operations'
  },
  {
    id: 8,
    category: 'Commercial & Institutional',
    title: 'Traditional Vedic Bhumi Pujan',
    location: 'Prabhand Nagar, Lucknow',
    image: bhumiPujanImg,
    fallback: constructionSupervisionImg,
    alt: 'Traditional Vedic ground-breaking foundation stone ceremony'
  },
  {
    id: 9,
    category: 'Residential Elevations',
    title: 'Architectural Blueprint & Structural Planning',
    location: 'Barabanki',
    image: consultancyImg,
    fallback: heroVillaImg,
    alt: 'Architectural floor plans and structural engineering blueprints'
  },
];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState('All Projects');

  const filteredItems = GALLERY_ITEMS.filter((item) =>
    activeCategory === 'All Projects' ? true : item.category === activeCategory
  );

  return (
    <div className="bg-[#FAFAFA] text-[#2A2F36]">
      <SEO
        title="Completed Residential & Commercial Projects | AVBUILDTECH Lucknow"
        description="Explore AVBUILDTECH's photo gallery of residential villas, modern modular kitchens, and institutional construction across Lucknow, Barabanki & Sitapur."
        canonicalPath="/gallery"
        keywords="construction gallery Lucknow, modern house elevation photos, modular kitchen design pictures, turnkey project photos Lucknow"
        breadcrumbs={[
          { name: 'Home', item: '/' },
          { name: 'Project Gallery', item: '/gallery' }
        ]}
      />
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
                  <SafeImage
                    src={item.image}
                    fallback={item.fallback}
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
