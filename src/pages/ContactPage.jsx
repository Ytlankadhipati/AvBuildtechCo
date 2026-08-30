import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, MessageSquare, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { fadeInUp, containerVariants, itemVariants, viewportConfig } from '../utils/animations';
import SEO, { BASE_LOCAL_BUSINESS_SCHEMA } from '../components/SEO';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    serviceRequired: 'Turnkey Construction (Gold Tier ₹1,799)',
    location: 'Lucknow',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = 'Please enter your full name';
    if (!formData.phone.trim() || formData.phone.length < 10) {
      errs.phone = 'Please enter a valid 10-digit phone number';
    }
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});

    // Direct WhatsApp forwarding to 9450291020
    const msg = `*AVBUILDTECH Website Inquiry*\n\n• Name: ${formData.name}\n• Phone: ${formData.phone}\n• Email: ${formData.email || 'N/A'}\n• Service: ${formData.serviceRequired}\n• Location: ${formData.location}\n• Message: ${formData.message || 'I would like to schedule a site consultation.'}`;

    window.open(`https://wa.me/919450291020?text=${encodeURIComponent(msg)}`, '_blank');
    setSubmitted(true);
  };

  return (
    <div className="bg-[#FAFAFA] text-[#2A2F36]">
      <SEO
        title="Contact Civil Engineers & Builders in Lucknow | AVBUILDTECH"
        description="Get in touch with AVBUILDTECH for turnkey home construction quotes, site inspections & architectural guidance in Lucknow, Barabanki & Sitapur. Contact us now!"
        canonicalPath="/contact"
        keywords="contact AVBUILDTECH, civil engineers Lucknow, construction quotes Lucknow, builder office IIM road, site consultation Lucknow"
        breadcrumbs={[
          { name: 'Home', item: '/' },
          { name: 'Contact Us', item: '/contact' }
        ]}
        schema={BASE_LOCAL_BUSINESS_SCHEMA}
      />
      {/* Header */}
      <section className="py-14 md:py-20 bg-[#F2F5F8] border-b border-gray-200">
        <motion.div
          {...fadeInUp}
          className="container-custom text-center max-w-3xl mx-auto"
        >
          <div className="text-xs uppercase font-bold tracking-wider text-[#C89B3C] mb-2">
            Get In Touch
          </div>
          <h1 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl text-[#102540] mb-4">
            Contact AVBUILDTECH
          </h1>
          <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
            Schedule an on-site consultation, request a detailed Bill of Quantities (BOQ), or visit our corporate office on IIM Road, Lucknow.
          </p>
        </motion.div>
      </section>

      {/* Main Grid */}
      <section className="py-16 md:py-20 bg-white border-b border-gray-200">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left: Contact Info & Map */}
            <motion.div
              {...fadeInUp}
              className="lg:col-span-5 space-y-6"
            >
              <h2 className="font-heading font-bold text-2xl text-[#102540]">
                Direct Contact Channels
              </h2>

              <div className="space-y-4">
                {/* Phone */}
                <div className="p-5 rounded-xl bg-[#F2F5F8] border border-gray-200 flex items-start gap-4 hover-lift">
                  <div className="w-11 h-11 rounded-lg bg-white border border-gray-200 flex items-center justify-center text-[#102540] shrink-0">
                    <Phone className="w-5 h-5 text-[#C89B3C]" />
                  </div>
                  <div>
                    <span className="text-[11px] uppercase font-bold text-gray-500 block">Phone (Direct Line)</span>
                    <a href="tel:+919936357740" className="font-heading font-bold text-lg text-[#102540] hover:text-[#C89B3C]">
                      +91 99363 57740
                    </a>
                    <span className="text-xs text-gray-500 block mt-0.5">Mon – Sat: 9:00 AM – 7:30 PM IST</span>
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="p-5 rounded-xl bg-[#E8F8F0] border border-[#A7E8C7] flex items-start gap-4 hover-lift">
                  <div className="w-11 h-11 rounded-lg bg-white border border-[#A7E8C7] flex items-center justify-center text-[#25D366] shrink-0">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] uppercase font-bold text-[#1EBE5D] block">WhatsApp Technical Desk</span>
                    <a
                      href="https://wa.me/919450291020"
                      target="_blank"
                      rel="noreferrer"
                      className="font-heading font-bold text-lg text-[#102540] hover:text-[#25D366]"
                    >
                      +91 94502 91020
                    </a>
                    <span className="text-xs text-gray-600 block mt-0.5">Send plot photos & get fast estimates</span>
                  </div>
                </div>

                {/* Email */}
                <div className="p-5 rounded-xl bg-[#F2F5F8] border border-gray-200 flex items-start gap-4 hover-lift">
                  <div className="w-11 h-11 rounded-lg bg-white border border-gray-200 flex items-center justify-center text-[#102540] shrink-0">
                    <Mail className="w-5 h-5 text-[#C89B3C]" />
                  </div>
                  <div>
                    <span className="text-[11px] uppercase font-bold text-gray-500 block">Email Inquiries</span>
                    <a href="mailto:avbuildtechco@gmail.com" className="font-heading font-bold text-sm text-[#102540] hover:text-[#C89B3C]">
                      avbuildtechco@gmail.com
                    </a>
                    <span className="text-xs text-gray-500 block mt-0.5">For tenders, BOQs, and institutional projects</span>
                  </div>
                </div>

                {/* Address */}
                <div className="p-5 rounded-xl bg-[#F2F5F8] border border-gray-200 space-y-2 hover-lift">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#C89B3C]" />
                    <div>
                      <h4 className="font-heading font-bold text-sm text-[#102540]">Corporate Headquarters</h4>
                      <p className="text-xs text-gray-600 leading-relaxed mt-0.5">
                        Sadabahar Colony, Prabhand Nagar, IIM Road, Lucknow – 226013, Uttar Pradesh, India
                      </p>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-gray-200/80">
                    <span className="text-[11px] uppercase font-bold text-gray-500 block mb-1">Service Area Coverage:</span>
                    <div className="flex flex-wrap gap-1.5">
                      {['Lucknow', 'Barabanki', 'Sitapur', 'Hardoi'].map((city) => (
                        <span key={city} className="bg-white border border-gray-300 text-xs px-2.5 py-0.5 rounded font-medium text-[#102540]">
                          {city}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Embedded Google Map */}
              <div className="rounded-xl overflow-hidden border border-gray-200 shadow-sm h-60 w-full bg-gray-100">
                <iframe
                  title="AVBUILDTECH Lucknow Location"
                  src="https://maps.google.com/maps?q=IIM+Road+Lucknow+Uttar+Pradesh+226013&t=&z=13&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                />
              </div>
            </motion.div>

            {/* Right: Contact & Consultation Form */}
            <motion.div
              {...fadeInUp}
              className="lg:col-span-7"
            >
              <div className="bg-[#F2F5F8] p-8 sm:p-10 rounded-2xl border border-gray-200 shadow-sm hover-lift">
                <div className="mb-6">
                  <h3 className="font-heading font-bold text-2xl text-[#102540]">
                    Request a Consultation / Quote
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 mt-1">
                    Fill out the form below. We will review your project details and contact you within 24 hours.
                  </p>
                </div>

                {submitted ? (
                  <div className="p-8 bg-white rounded-xl border border-green-200 text-center space-y-3">
                    <CheckCircle2 className="w-12 h-12 text-[#25D366] mx-auto" />
                    <h4 className="font-heading font-bold text-xl text-[#102540]">
                      Inquiry Dispatched!
                    </h4>
                    <p className="text-xs sm:text-sm text-gray-600 max-w-md mx-auto">
                      Thank you. Your message has been forwarded to our WhatsApp team. You can also reach us directly on WhatsApp at <strong>+91 94502 91020</strong>.
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="btn-outline-navy text-xs py-2 px-6 mt-2"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Name */}
                    <div>
                      <label className="block text-xs uppercase font-bold text-gray-700 mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Anand Verma"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className={`w-full bg-white border ${errors.name ? 'border-red-500 ring-1 ring-red-500' : 'border-gray-300'
                          } rounded-lg px-4 py-2.5 text-sm text-gray-900 focus:outline-none focus:border-[#102540]`}
                      />
                      {errors.name && (
                        <span className="text-[11px] text-red-600 flex items-center gap-1 mt-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          {errors.name}
                        </span>
                      )}
                    </div>

                    {/* Phone & Email */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs uppercase font-bold text-gray-700 mb-1">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          placeholder="+91 94502 91020"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className={`w-full bg-white border ${errors.phone ? 'border-red-500 ring-1 ring-red-500' : 'border-gray-300'
                            } rounded-lg px-4 py-2.5 text-sm text-gray-900 focus:outline-none focus:border-[#102540]`}
                        />
                        {errors.phone && (
                          <span className="text-[11px] text-red-600 flex items-center gap-1 mt-1">
                            <AlertCircle className="w-3.5 h-3.5" />
                            {errors.phone}
                          </span>
                        )}
                      </div>

                      <div>
                        <label className="block text-xs uppercase font-bold text-gray-700 mb-1">
                          Email Address (Optional)
                        </label>
                        <input
                          type="email"
                          placeholder="name@example.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full bg-white border border-gray-300 rounded-lg px-4 py-2.5 text-sm text-gray-900 focus:outline-none focus:border-[#102540]"
                        />
                      </div>
                    </div>

                    {/* Service & Location */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs uppercase font-bold text-gray-700 mb-1">
                          Service Required
                        </label>
                        <select
                          value={formData.serviceRequired}
                          onChange={(e) => setFormData({ ...formData, serviceRequired: e.target.value })}
                          className="w-full bg-white border border-gray-300 rounded-lg px-3.5 py-2.5 text-sm text-gray-900 focus:outline-none focus:border-[#102540]"
                        >
                          <option value="Turnkey Construction (Gold Tier ₹1,799)">Turnkey Construction (Gold Tier ₹1,799)</option>
                          <option value="Turnkey Construction (Diamond Tier ₹1,999)">Turnkey Construction (Diamond Tier ₹1,999)</option>
                          <option value="Turnkey Construction (Silver Tier ₹1,199)">Turnkey Construction (Silver Tier ₹1,199)</option>
                          <option value="Interior Design & Modular Kitchen">Interior Design & Modular Kitchen</option>
                          <option value="Construction for Schools">Construction for Schools</option>
                          <option value="Construction for Hospitals">Construction for Hospitals</option>
                          <option value="Architectural Design & Blueprint">Architectural Design & Blueprint</option>
                          <option value="Land Mining & Excavation">Land Mining & Excavation</option>
                          <option value="Building Staff Deployment">Building Staff Deployment</option>
                          <option value="Crane Services">Crane Services</option>
                          <option value="Bhumi Pujan Coordination">Bhumi Pujan Coordination</option>
                          <option value="Solar Installation">Solar Installation</option>
                          <option value="Material Supply">Material Supply</option>
                          <option value="General Inquiry">General Inquiry</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs uppercase font-bold text-gray-700 mb-1">
                          Project Location
                        </label>
                        <select
                          value={formData.location}
                          onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                          className="w-full bg-white border border-gray-300 rounded-lg px-3.5 py-2.5 text-sm text-gray-900 focus:outline-none focus:border-[#102540]"
                        >
                          <option value="Lucknow">Lucknow (Urban / Rural)</option>
                          <option value="Barabanki">Barabanki District</option>
                          <option value="Sitapur">Sitapur District</option>
                          <option value="Hardoi">Hardoi District</option>
                          <option value="Other UP">Other (Uttar Pradesh)</option>
                        </select>
                      </div>
                    </div>

                    {/* Message */}
                    <div>
                      <label className="block text-xs uppercase font-bold text-gray-700 mb-1">
                        Message / Plot Details
                      </label>
                      <textarea
                        rows={4}
                        placeholder="Mention plot dimensions, desired floors, or specific timeline..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full bg-white border border-gray-300 rounded-lg px-4 py-2.5 text-sm text-gray-900 focus:outline-none focus:border-[#102540] resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="btn-gold w-full py-3 text-sm justify-center gap-2 mt-2"
                    >
                      <Send className="w-4 h-4" />
                      <span>Submit Inquiry via WhatsApp</span>
                    </button>

                    <p className="text-[11px] text-gray-500 text-center pt-1">
                      * All pricing is subject to on-site verification and Bill of Quantities agreement. Excluding GST — as applicable.
                    </p>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
