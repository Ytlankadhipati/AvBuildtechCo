import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import whiteLogo from '../assets/AVBUILDTECH_logo_white_transparent.png';
import { Phone, Mail, MapPin, MessageSquare, ArrowRight } from 'lucide-react';
import { servicesData } from '../data/servicesData';
import { fadeInUp } from '../utils/animations';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#102540] text-white pt-16 pb-12 border-t border-[#1E3B60]">
      <motion.div
        {...fadeInUp}
        className="container-custom"
      >
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
          {/* Col 1 & 2: Brand Identity */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <Link to="/" className="flex items-center gap-3 group focus:outline-none" aria-label="AVBUILDTECH Home">
              <img
                src={whiteLogo}
                alt="AVBUILDTECH Logo"
                className="h-10 md:h-12 w-auto object-contain block"
                style={{ maxHeight: '48px' }}
              />
              <div className="flex flex-col">
                <span className="font-heading font-bold text-xl text-white tracking-tight leading-tight">
                  AVBUILDTECH
                </span>
                <span className="text-[10px] uppercase tracking-widest text-[#C89B3C] font-semibold">
                  Building Spaces. Creating Legacies.
                </span>
              </div>
            </Link>

            <p className="text-sm text-gray-300 leading-relaxed max-w-sm">
              Turnkey residential and commercial construction company based in Lucknow, India. We deliver honest craftsmanship, certified materials, and transparent pricing from foundation to finish.
            </p>

            <div className="pt-2">
              <div className="inline-block bg-[#1A365D] border border-white/10 px-3.5 py-1.5 rounded-md text-xs text-[#C89B3C] font-medium">
                Turnkey Construction & Interiors • Lucknow
              </div>
            </div>
          </div>

          {/* Col 3: Services */}
          <div className="flex flex-col gap-3">
            <h4 className="font-heading font-semibold text-sm uppercase tracking-wider text-[#C89B3C]">
              Services
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-gray-300">
              {servicesData.slice(0, 7).map((s) => (
                <li key={s.id}>
                  <Link to={s.path} className="hover:text-white transition-colors">
                    {s.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/services" className="text-[#C89B3C] hover:underline font-medium inline-flex items-center gap-1">
                  <span>View All 12 Services</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Quick Links */}
          <div className="flex flex-col gap-3">
            <h4 className="font-heading font-semibold text-sm uppercase tracking-wider text-[#C89B3C]">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-gray-300">
              <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/interior" className="hover:text-white transition-colors">Interior Design</Link></li>
              <li><Link to="/packages" className="hover:text-white transition-colors">Rate Chart & Packages</Link></li>
              <li><Link to="/schools" className="hover:text-white transition-colors">School Construction</Link></li>
              <li><Link to="/hospitals" className="hover:text-white transition-colors">Hospital Construction</Link></li>
              <li><Link to="/gallery" className="hover:text-white transition-colors">Project Gallery</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact & Quote</Link></li>
            </ul>
          </div>

          {/* Col 5: Contact & Address */}
          <div className="flex flex-col gap-3">
            <h4 className="font-heading font-semibold text-sm uppercase tracking-wider text-[#C89B3C]">
              Contact Us
            </h4>
            <div className="space-y-2.5 text-xs sm:text-sm text-gray-300">
              <a href="tel:+919936357740" className="flex items-start gap-2 hover:text-white transition-colors">
                <Phone className="w-4 h-4 text-[#C89B3C] shrink-0 mt-0.5" />
                <span>+91 88088 82417</span>
              </a>
              <a href="https://wa.me/919450291020" target="_blank" rel="noreferrer" className="flex items-start gap-2 hover:text-[#25D366] transition-colors">
                <MessageSquare className="w-4 h-4 text-[#25D366] shrink-0 mt-0.5" />
                <span>WhatsApp Desk</span>
              </a>
              <a href="mailto:avbuildtechco@gmail.com" className="flex items-start gap-2 hover:text-white transition-colors">
                <Mail className="w-4 h-4 text-[#C89B3C] shrink-0 mt-0.5" />
                <span>avbuildtechco@gmail.com</span>
              </a>
              <div className="flex items-start gap-2 text-gray-300">
                <MapPin className="w-4 h-4 text-[#C89B3C] shrink-0 mt-0.5" />
                <span className="leading-snug">
                  Sadabahar Colony, Prabhand Nagar, IIM Road, Lucknow – 226013, UP, India
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Sub-footer */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <div>
            © {currentYear} AVBUILDTECH. All rights reserved.
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-gray-400 font-medium">Service Areas:</span>
            {['Lucknow', 'Barabanki', 'Sitapur', 'Hardoi'].map((city) => (
              <span
                key={city}
                className="bg-[#1A365D] text-gray-200 px-2.5 py-0.5 rounded text-[11px] font-medium border border-white/10"
              >
                {city}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </footer>
  );
}
