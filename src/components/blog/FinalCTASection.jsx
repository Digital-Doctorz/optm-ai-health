import React, { useState } from 'react';
import { Phone, Calendar, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';

/**
 * Final CTA Section - Multiple Conversion Options
 */
export default function FinalCTASection({ 
  onBookingClick,
  phoneNumbers = {
    delhi: "+91-11-4059-5555",
    kolkata: "+91-33-4008-5555",
    panchkula: "+91-99886-23407"
  }
}) {
  const [selectedCity, setSelectedCity] = useState('delhi');

  return (
    <div className="bg-gradient-to-br from-green-600 to-blue-600 rounded-2xl p-8 md:p-12 my-12 text-white">
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Your Next Step
        </h2>
        <p className="text-xl text-green-100 max-w-3xl mx-auto">
          Choose the option that works best for you. All paths lead to the same result: permanent, natural pain relief.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-8">
        {/* Option 1: Call to Book */}
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border-2 border-white/20 hover:bg-white/20 transition-all">
          <div className="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center mb-4">
            <Calendar className="w-6 h-6 text-green-900" />
          </div>
          <h3 className="text-xl font-bold mb-3">Call to Book</h3>
          <p className="text-green-100 mb-6 text-sm">
            Schedule your Rs. 990 AI diagnostic assessment and get a personalized treatment plan
          </p>
          <a 
            href={`tel:${phoneNumbers[selectedCity].replace(/[\s\-]/g, '')}`}
            className="block w-full bg-yellow-400 text-green-900 hover:bg-yellow-300 font-bold text-center py-2 rounded-md"
          >
            Call to Book
          </a>
        </div>

        {/* Option 2: Call Now */}
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border-2 border-white/20 hover:bg-white/20 transition-all">
          <div className="w-12 h-12 bg-blue-400 rounded-full flex items-center justify-center mb-4">
            <Phone className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-xl font-bold mb-3">Call Now</h3>
          <p className="text-green-100 mb-4 text-sm">
            Speak directly with our team. Select your nearest clinic:
          </p>
          
          <div className="space-y-2 mb-4">
            <button
              onClick={() => setSelectedCity('delhi')}
              className={`w-full text-left px-3 py-2 rounded-lg transition-all ${
                selectedCity === 'delhi' ? 'bg-white/30' : 'bg-white/10 hover:bg-white/20'
              }`}
            >
              <div className="font-semibold">Delhi</div>
              <div className="text-xs text-green-100">+91-11-4059-5555</div>
            </button>
            <button
              onClick={() => setSelectedCity('kolkata')}
              className={`w-full text-left px-3 py-2 rounded-lg transition-all ${
                selectedCity === 'kolkata' ? 'bg-white/30' : 'bg-white/10 hover:bg-white/20'
              }`}
            >
              <div className="font-semibold">Kolkata</div>
              <div className="text-xs text-green-100">+91-33-4008-5555</div>
            </button>
            <button
              onClick={() => setSelectedCity('panchkula')}
              className={`w-full text-left px-3 py-2 rounded-lg transition-all ${
                selectedCity === 'panchkula' ? 'bg-white/30' : 'bg-white/10 hover:bg-white/20'
              }`}
            >
              <div className="font-semibold">Panchkula</div>
              <div className="text-xs text-green-100">+91-99886-23407</div>
            </button>
          </div>

          <a 
            href={`tel:${phoneNumbers[selectedCity].replace(/[\s\-]/g, '')}`}
            className="block w-full bg-blue-500 hover:bg-blue-600 text-white text-center py-3 rounded-lg font-bold transition-all"
          >
            <Phone className="w-4 h-4 inline mr-2" />
            Call {selectedCity.charAt(0).toUpperCase() + selectedCity.slice(1)}
          </a>
        </div>

        {/* Option 3: Download Guide */}
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border-2 border-white/20 hover:bg-white/20 transition-all">
          <div className="w-12 h-12 bg-purple-400 rounded-full flex items-center justify-center mb-4">
            <Download className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-xl font-bold mb-3">Get Free Guide</h3>
          <p className="text-green-100 mb-6 text-sm">
            Download our comprehensive pain management guide and learn more at your own pace
          </p>
          <a 
            href="#email-form"
            className="block w-full bg-purple-500 hover:bg-purple-600 text-white text-center py-3 rounded-lg font-bold transition-all"
          >
            Download Now
          </a>
        </div>
      </div>

      <div className="text-center">
        <p className="text-green-100 text-sm">
          ✓ 100,000+ patients treated • ✓ Ministry of AYUSH approved • ✓ Zero side effects
        </p>
      </div>
    </div>
  );
}