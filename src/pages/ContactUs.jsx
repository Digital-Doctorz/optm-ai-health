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
                    <p className="flex items-center gap-3">
                      <Phone className="w-5 h-5 text-purple-600 flex-shrink-0" />
                      <span>+91-9555-9555-95</span>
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

          <div className="below-fold-section"><React.Suspense fallback={null}><ErrorBoundary><FAQSection /></ErrorBoundary></React.Suspense></div>

        </div>
      </div>
      <AppointmentModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />
    </>
  );
}


