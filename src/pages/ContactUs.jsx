import React, { useState } from "react";
import ErrorBoundary from '../components/ErrorBoundary';
import SEOOptimizer from '../components/SEOOptimizer';
import HeroSection from '../components/HeroSection';
import { MapPin, Phone } from 'lucide-react';
import BreadcrumbSchema from '../components/BreadcrumbSchema';
import AppointmentModal from '../components/AppointmentModal';

const FAQSection = React.lazy(() => import("../components/FAQSection"));

export default function ContactUs() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "name": "Contact OPTM Healthcare | Non-Surgical Pain Management Clinics",
    "description": "Contact OPTM Healthcare for non-surgical pain management. Clinics in Delhi, Kolkata, and Panchkula.",
    "inLanguage": "en-IN",
    "keywords": "contact optm healthcare, pain clinic contact, optm phone number, optm address"
  };

  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  return (
    <>
      <SEOOptimizer page={{ name: 'Contact Us', url: '/contact-us' }} customSchema={schema} />

      <div className="sr-only">
        <p>Call or visit OPTM Healthcare in Delhi, Kolkata, or Panchkula for non-surgical pain care.</p>
      </div>

      <div className="min-h-screen">
        <div itemScope itemType="https://schema.org/ContactPage">
          <ErrorBoundary>
            <HeroSection 
              seoH1Prefix="Contact OPTM Healthcare — "
              title="Contact Us"
              subtitle="Three clinics. Same protocol. Call the one you can actually get to."
            />
          </ErrorBoundary>
          
          <BreadcrumbSchema breadcrumbs={[
            { name: "Home", url: "/" },
            { name: "Contact Us", url: "/contact-us" }
          ]} />
          
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <p className="text-center text-gray-600 max-w-2xl mx-auto mb-10">
              If you have been told to “live with it” or to book a replacement, start here. After the bloodwork we will tell you whether we can help — and if we cannot, we will say so.
            </p>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Delhi Clinic */}
              <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-xl text-gray-900 mb-4">Delhi Clinic</h3>
                  <div className="space-y-4 text-gray-600">
                    <p className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-purple-600 flex-shrink-0 mt-1" />
                      <span>F-38, Block-F, South Extension-1, New Delhi 110049</span>
                    </p>
                    <p className="flex items-center gap-3">
                      <Phone className="w-5 h-5 text-purple-600 flex-shrink-0" />
                      <span>+91-11-4059-5555</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Kolkata Clinic */}
              <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-xl text-gray-900 mb-4">Kolkata Clinic</h3>
                  <div className="space-y-4 text-gray-600">
                    <p className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-purple-600 flex-shrink-0 mt-1" />
                      <span>145, Rash Behari Avenue, Gariahat, Kolkata 700029</span>
                    </p>
                    <p className="flex items-start gap-3">
                      <Phone className="w-5 h-5 text-purple-600 flex-shrink-0 mt-1" />
                      <span>
                        <a href="tel:+918276995388" className="hover:text-purple-800">+91-8276995388</a>
                        <span className="block text-sm text-gray-500">Booking line +91-9555-9555-95</span>
                        <span className="block text-sm">Monday–Saturday 10:00 AM–6:00 PM, Sunday closed</span>
                      </span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Panchkula Clinic */}
              <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-xl text-gray-900 mb-4">Panchkula Clinic</h3>
                  <div className="space-y-4 text-gray-600">
                    <p className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-purple-600 flex-shrink-0 mt-1" />
                      <span>1003, Sector 11, Near Panchkula Golf Club, Panchkula 134109</span>
                    </p>
                    <p className="flex items-center gap-3">
                      <Phone className="w-5 h-5 text-purple-600 flex-shrink-0" />
                      <span>+91-99886-23407</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 text-center">
               <button onClick={() => setIsBookingModalOpen(true)} className="bg-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-purple-700 transition text-center">
                  Book Assessment
               </button>
            </div>
          </section>

          {/* Clinic maps — supports "pain clinic near me" / local-pack intent */}
          <section className="bg-gray-50 py-14">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2 text-center">Find an OPTM Clinic Near You</h2>
              <p className="text-gray-600 text-center mb-10 max-w-2xl mx-auto">
                Non-surgical pain care in Delhi, Kolkata and Panchkula. Tap a map for directions.
              </p>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {[
                  {
                    city: 'Delhi',
                    title: 'OPTM Delhi pain clinic map — South Extension, New Delhi',
                    src: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3504.0926834164893!2d77.2177309!3d28.567087799999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce2425cf9a9ad%3A0xe51db686539e08fa!2sOPTM%20Healthcare!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin',
                  },
                  {
                    city: 'Kolkata',
                    title: 'OPTM Kolkata pain clinic map — 145 Rash Behari Avenue, Gariahat',
                    src: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3685.2443026367375!2d88.3653155!3d22.5137592!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a0276a16eb88383%3A0xc48deee3839217e1!2sOPTM%20Healthcare!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin',
                  },
                  {
                    city: 'Panchkula',
                    title: 'OPTM Panchkula pain clinic map — Sector 11',
                    src: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3430.737482813589!2d76.8584877!3d30.697669!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390f935fcd91c13d%3A0xeabff19fe99bbdbf!2sSector%2011%2C%20Panchkula%2C%20Haryana!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin',
                  },
                ].map(({ city, title, src }) => (
                  <div key={city} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
                    <h3 className="font-bold text-gray-900 px-5 py-3">{city} Clinic</h3>
                    <iframe
                      title={title}
                      src={src}
                      className="w-full h-64 border-0"
                      allowFullScreen=""
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <div className="below-fold-section"><React.Suspense fallback={null}><ErrorBoundary><FAQSection /></ErrorBoundary></React.Suspense></div>

        </div>
      </div>
      <AppointmentModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />
    </>
  );
}


