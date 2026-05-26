import React from 'react';
import { Phone, Calendar, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function BlogPostFinalCTA({ onBookingClick, city = "Delhi" }) {
  const cityPhones = {
    Delhi: '+91-11-4059-5555',
    Kolkata: '+91-33-4008-5555',
    Panchkula: '+91-99886-23407'
  };

  const phone = cityPhones[city] || cityPhones.Delhi;

  return (
    <section className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-8 md:p-12 mb-8 text-white">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Your Next Step (If You're Serious)</h2>
        <p className="text-xl text-gray-300 mb-8">
          Look, reading about this is one thing. Actually taking action is another. 
          Here's what you can do right now:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 hover:bg-white/20 transition-all">
            <Phone className="w-12 h-12 mx-auto mb-4 text-green-400" />
            <h3 className="font-bold text-lg mb-2">Call Us Now</h3>
            <p className="text-gray-300 text-sm mb-4">Speak directly with our medical team</p>
            <a 
              href={`tel:${phone.replace(/[^0-9+]/g, '')}`}
              className="inline-block bg-green-600 hover:bg-green-700 px-6 py-2 rounded-lg font-semibold transition-colors"
            >
              {phone}
            </a>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 hover:bg-white/20 transition-all">
            <Calendar className="w-12 h-12 mx-auto mb-4 text-blue-400" />
            <h3 className="font-bold text-lg mb-2">Call to Book</h3>
            <p className="text-gray-300 text-sm mb-4">₹990 comprehensive AI diagnosis</p>
            <a 
              href={`tel:${phone.replace(/[^0-9+]/g, '')}`}
              className="inline-block bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-md font-semibold transition-colors"
            >
              Call to Schedule
            </a>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 hover:bg-white/20 transition-all">
            <Download className="w-12 h-12 mx-auto mb-4 text-purple-400" />
            <h3 className="font-bold text-lg mb-2">Get Free Guide</h3>
            <p className="text-gray-300 text-sm mb-4">Download complete treatment protocol</p>
            <Button 
              onClick={() => document.getElementById('lead-capture-form')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-purple-600 hover:bg-purple-700"
            >
              Download PDF
            </Button>
          </div>
        </div>

        <div className="bg-green-900/30 border border-green-600/50 rounded-lg p-6">
          <p className="text-lg font-semibold mb-2">Why Wait?</p>
          <p className="text-gray-300">
            Every day you delay is another day living with pain. 
            100,000+ patients have already taken this step. 
            Will you be next?
          </p>
        </div>
      </div>
    </section>
  );
}