import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

// Pages
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import InteriorPage from './pages/InteriorPage';
import SchoolsPage from './pages/SchoolsPage';
import HospitalsPage from './pages/HospitalsPage';
import PackagesPage from './pages/PackagesPage';
import GalleryPage from './pages/GalleryPage';
import ContactPage from './pages/ContactPage';

// Scroll to top on route change
function ScrollToTop() {
    const { pathname } = useLocation();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);

    return null;
}

export default function App() {
    return (
        <BrowserRouter>
            <ScrollToTop />
            <div className="min-h-screen bg-[#FAFAFA] text-[#2A2F36] flex flex-col selection:bg-[#C89B3C] selection:text-white">
                {/* Global Sticky Light Navbar */}
                <Navbar />

                {/* Dynamic Route Pages */}
                <main className="flex-1 w-full">
                    <Routes>
                        <Route path="/" element={<HomePage />} />
                        <Route path="/about" element={<AboutPage />} />
                        <Route path="/services" element={<ServicesPage />} />
                        <Route path="/services/:slug" element={<ServiceDetailPage />} />
                        <Route path="/interior" element={<InteriorPage />} />
                        <Route path="/schools" element={<SchoolsPage />} />
                        <Route path="/hospitals" element={<HospitalsPage />} />
                        <Route path="/packages" element={<PackagesPage />} />
                        <Route path="/gallery" element={<GalleryPage />} />
                        <Route path="/contact" element={<ContactPage />} />
                        {/* Fallback */}
                        <Route path="*" element={<HomePage />} />
                    </Routes>
                </main>

                {/* Floating WhatsApp Action */}
                <WhatsAppButton />

                {/* Global Navy Footer */}
                <Footer />
            </div>
        </BrowserRouter>
    );
}
