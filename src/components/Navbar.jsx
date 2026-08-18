import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import navyLogo from '../assets/AVBUILDTECH_logo_transparent.png';
import { Menu, X, Phone, ArrowRight } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Interior', path: '/interior' },
    { name: 'Packages', path: '/packages' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header
      className={`sticky top-0 left-0 right-0 z-50 bg-white transition-all duration-300 border-b border-gray-200/80 ${
        scrolled ? 'shadow-md py-3' : 'py-4'
      }`}
    >
      <div className="container-custom flex items-center justify-between">
        {/* Brand Logo & Wordmark */}
        <Link to="/" className="flex items-center gap-3 group focus:outline-none shrink-0" aria-label="AVBUILDTECH Home">
          <img
            src={navyLogo}
            alt="AVBUILDTECH Logo"
            className="h-9 md:h-10 w-auto object-contain block"
            style={{ maxHeight: '40px' }}
          />
          <div className="flex flex-col">
            <span className="font-heading font-extrabold text-base md:text-lg tracking-tight text-[#102540] leading-none">
              AVBUILDTECH
            </span>
            <span className="text-[10px] uppercase tracking-widest text-[#C89B3C] font-semibold mt-0.5">
              Lucknow
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-7">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors duration-150 relative py-1 ${
                  isActive
                    ? 'text-[#102540] font-bold after:content-[""] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-[#C89B3C]'
                    : 'text-gray-600 hover:text-[#102540]'
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}
        </nav>

        {/* Right CTA Button & Mobile Toggle */}
        <div className="flex items-center gap-4">
          <Link
            to="/contact"
            className="btn-gold text-xs sm:text-sm hidden sm:inline-flex items-center gap-1.5"
            id="nav-quote-cta"
          >
            <span>Free Quote</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-md text-gray-700 hover:text-[#102540] hover:bg-gray-100 focus:outline-none transition-colors"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu with Smooth Motion Animation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 top-[65px] z-40 bg-white lg:hidden flex flex-col justify-between p-6 shadow-xl border-t border-gray-200"
          >
            <div className="flex flex-col gap-3">
              <div className="text-xs uppercase tracking-wider font-semibold text-[#C89B3C] pb-2 border-b border-gray-100">
                Site Navigation
              </div>
              {navItems.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.path}
                  className={({ isActive }) =>
                    `text-base font-semibold py-2.5 px-3 rounded-lg transition-colors ${
                      isActive
                        ? 'bg-[#F2F5F8] text-[#102540] font-bold text-[#C89B3C]'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`
                  }
                >
                  {item.name}
                </NavLink>
              ))}
            </div>

            <div className="pt-6 border-t border-gray-200 flex flex-col gap-3">
              <Link
                to="/contact"
                className="btn-gold w-full py-3 text-sm justify-center"
              >
                Free Quote
              </Link>
              <a
                href="tel:+918808882417"
                className="flex items-center justify-center gap-2 text-xs font-semibold text-gray-600 hover:text-[#102540] py-2"
              >
                <Phone className="w-3.5 h-3.5 text-[#C89B3C]" />
                <span>Call: +91 88088 82417</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
