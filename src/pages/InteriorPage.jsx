import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight } from 'lucide-react';
import { fadeInUp, containerVariants, itemVariants, viewportConfig } from '../utils/animations';
import interiorModularKitchenImg from '../assets/interior_modular_kitchen.jpg';
import masterBedroomImg from '../assets/master_bedroom.jpg';
import SafeImage from '../components/SafeImage';
import SEO from '../components/SEO';

const INTERIOR_OFFERINGS = [
  {
    title: 'Factory-Finished Modular Kitchens',
    desc: 'Marine grade BWP/BWR plywood carcasses, German soft-close tandem drawers, anti-scratch acrylic/laminate shutters, and quartz/granite stone slabs.',
    inDiamond: true
  },
  {
    title: 'Floor-to-Ceiling Custom Wardrobes',
    desc: 'Heavy-duty sliding and openable wardrobes with commercial ply core, high-gloss laminate finish, and integrated multi-tier organizers.',
    inDiamond: true
  },
  {
    title: 'Designer Gypsum False Ceilings',
    desc: 'Multi-layer perimeter cove false ceilings in drawing and master bedrooms with concealed warm LED strip lighting and spotlights.',
    inDiamond: true
  },
  {
    title: 'POP Molding & Decorative Wall Paneling',
    desc: 'Precision Plaster of Paris wall cornices, flute panels, accent TV unit backgrounds, and premium Asian Paints Royale finishes.',
    inDiamond: true
  },
  {
    title: 'Toughened Glass Balcony Railings',
    desc: '12mm architectural toughened glass panels anchored with SS-304 heavy base spigots and sleek top profile handrails.',
    inDiamond: true
  },
  {
    title: 'Luxury Bathrooms & Sanitaryware',
    desc: 'Concealed plumbing with wall-hung commodes, vanity counters, glass shower partitions, and chrome quarter-turn fixtures.',
    inDiamond: false
  }
];

const INTERIOR_SHOWCASE_PHOTOS = [
  {
    // Modular kitchen — local asset, always correct
    caption: 'Modular Kitchen with Quartz Countertop',
    image: interiorModularKitchenImg,
    fallback: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=1200&q=80',
    alt: 'Modern modular kitchen with quartz countertop and soft-close cabinetry'
  },
  {
    // Walk-in wardrobe / sliding wardrobe interior
    caption: 'Master Bedroom Sliding Wardrobe',
    image: masterBedroomImg,
    fallback: interiorModularKitchenImg,
    alt: 'Custom floor to ceiling sliding bedroom wardrobe with gloss laminate'
  },
  {
    // Modern living room with LED cove false ceiling
    caption: 'Drawing Room Gypsum False Ceiling with LED Cove',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=80',
    fallback: interiorModularKitchenImg,
    alt: 'Gypsum false ceiling design with warm ambient LED cove lighting in drawing room'
  },
  {
    // Glass staircase / glass balcony railing interior
    caption: 'Toughened Glass Balcony Railing',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
    fallback: interiorModularKitchenImg,
    alt: 'Toughened architectural glass balcony railing with stainless steel profile'
  },
  {
    // Feature wall / TV console with decorative paneling
    caption: 'POP Wall Paneling & TV Console',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80',
    fallback: interiorModularKitchenImg,
    alt: 'Modern living room decorative wall paneling and custom TV unit'
  },
  {
    // Luxury bathroom with glass shower and vanity
    caption: 'Luxury Bathroom & Glass Shower Partition',
    image: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=1200&q=80',
    fallback: interiorModularKitchenImg,
    alt: 'Luxury bathroom with glass shower partition, wall-hung commode and vanity counter'
  }
];

export default function InteriorPage() {
  return (
    <div className="bg-[#FAFAFA] text-[#2A2F36]">
      <SEO
        title="Modern Interior Design & Modular Kitchens in Lucknow | AVBUILDTECH"
        description="Bespoke turnkey interior design in Lucknow: factory modular kitchens, master wardrobes, gypsum false ceilings & POP paneling. Schedule your design consultation."
        canonicalPath="/interior"
        keywords="interior design Lucknow, modular kitchen Lucknow, false ceiling contractors, bedroom wardrobes, turnkey home interiors Lucknow"
        breadcrumbs={[
          { name: 'Home', item: '/' },
          { name: 'Interior Design', item: '/interior' }
        ]}
      />
      {/* Header */}
      <section className="py-14 md:py-20 bg-[#F2F5F8] border-b border-gray-200">
        <motion.div
          {...fadeInUp}
          className="container-custom text-center max-w-3xl mx-auto"
        >
          <div className="text-xs uppercase font-bold tracking-wider text-[#C89B3C] mb-2">
            Turnkey Interior Styling
          </div>
          <h1 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl text-[#102540] mb-4">
            Bespoke Residential & Commercial Interiors
          </h1>
          <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
            From factory-crafted modular kitchens to ambient LED false ceilings, AVBUILDTECH delivers move-in ready elegance tailored to modern lifestyles in Lucknow.
          </p>
        </motion.div>
      </section>

      {/* Overview & Diamond Link */}
      <section className="py-16 bg-white border-b border-gray-200">
        <div className="container-custom">
          <motion.div
            {...fadeInUp}
            className="bg-[#102540] text-white rounded-2xl p-8 mb-16 flex flex-col md:flex-row items-center justify-between gap-6 shadow-md hover-lift"
          >
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#C89B3C] uppercase tracking-wider">
                <Sparkles className="w-4 h-4" />
                <span>Featured in Our Diamond Package (₹1,999/sqft)</span>
              </div>
              <h2 className="font-heading font-bold text-xl sm:text-2xl text-white">
                Turnkey Construction + Full Interior Fit-Out
              </h2>
              <p className="text-xs sm:text-sm text-gray-300 max-w-xl">
                Get full structural construction along with a modular kitchen, wardrobe, false ceiling, and glass railings bundled seamlessly in our Diamond Tier.
              </p>
            </div>
            <Link to="/packages" className="btn-gold text-xs sm:text-sm py-2.5 px-6 shrink-0">
              <span>View Diamond Package Details</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          <motion.div
            {...fadeInUp}
            className="text-center max-w-2xl mx-auto mb-12"
          >
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-[#102540] mb-2">
              Our Core Interior Design Offerings
            </h2>
            <p className="text-xs sm:text-sm text-gray-600">
              Each interior project is crafted with high-durability core materials and precision factory assembly.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={viewportConfig}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {INTERIOR_OFFERINGS.map((item, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="bg-[#F2F5F8] border border-gray-200 rounded-xl p-6 flex flex-col justify-between hover-lift"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-10 h-10 rounded-lg bg-white border border-gray-200 flex items-center justify-center text-[#C89B3C]">
                      <Sparkles className="w-5 h-5" />
                    </div>
                    {item.inDiamond && (
                      <span className="text-[10px] uppercase font-mono font-bold text-[#102540] bg-[#E2E8F0] px-2 py-0.5 rounded">
                        Diamond Tier Inclusion
                      </span>
                    )}
                  </div>

                  <h3 className="font-heading font-bold text-base text-[#102540] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Interior Gallery Photo Grid (Real Photos) */}
      <section className="py-16 bg-[#F2F5F8] border-b border-gray-200">
        <div className="container-custom">
          <motion.div
            {...fadeInUp}
            className="text-center max-w-2xl mx-auto mb-10"
          >
            <div className="text-xs uppercase font-bold tracking-wider text-[#C89B3C] mb-1">
              Visual Portfolio
            </div>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-[#102540] mb-2">
              Interior Showcase
            </h2>
            <p className="text-xs sm:text-sm text-gray-600">
              High-resolution photographs of modular kitchens, wardrobes, and false ceilings.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={viewportConfig}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {INTERIOR_SHOWCASE_PHOTOS.map((item, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group flex flex-col justify-between hover-lift"
              >
                <div className="aspect-[4/3] bg-gray-100 overflow-hidden">
                  <SafeImage
                    src={item.image}
                    fallback={item.fallback}
                    alt={item.alt}
                    loading="lazy"
                    className="w-full h-full object-cover block group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-heading font-bold text-sm text-[#102540] leading-snug">
                    {item.caption}
                  </h3>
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
            Ready to Design Your Dream Interiors?
          </h3>
          <p className="text-xs sm:text-sm text-gray-300">
            Book an in-person consultation at our Lucknow office or schedule a site visit to discuss modular kitchen and interior layouts.
          </p>
          <div className="pt-2">
            <Link to="/contact" className="btn-gold py-2.5 px-7 text-sm">
              <span>Request Interior Quote</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
