import React from 'react';
import { MapPin, Check, ExternalLink, Building2, Star, Phone } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

/**
 * Guide for setting up Google Business Profiles for all 3 locations
 * This is critical for local SEO and Google Maps visibility
 */
export default function GoogleBusinessGuide() {
  const locations = [
    {
      name: "Delhi Clinic",
      address: "F-38, Block-F, South Extension-1, New Delhi, Delhi 110049",
      phone: "+91-11-4059-5555",
      category: "Pain Management Clinic",
      keywords: "pain management delhi, knee pain treatment south extension, ai pain diagnosis delhi, chronic pain clinic delhi"
    },
    {
      name: "Kolkata Clinic",
      address: "145, Rash Behari Avenue, Gariahat, Kolkata, West Bengal 700029",
      phone: "+91-33-4008-5555",
      category: "Pain Management Clinic",
      keywords: "pain management kolkata, knee osteoarthritis treatment gariahat, back pain clinic kolkata, ai diagnosis kolkata"
    },
    {
      name: "Panchkula Clinic",
      address: "1003, Sector 11, Panchkula, Haryana 134109",
      phone: "+91-99886-23407",
      category: "Pain Management Clinic",
      keywords: "pain management panchkula, chronic pain clinic sector 11, knee pain treatment panchkula, ai biomarker testing haryana"
    }
  ];

  const setupSteps = [
    {
      title: "Create/Claim Your Business",
      desc: "Go to google.com/business and sign in. Search for 'OPTM Healthcare' + location. If listed, claim it. If not, create new listing.",
      link: "https://www.google.com/business/"
    },
    {
      title: "Complete All Information",
      desc: "Add exact business name, category (Pain Management Clinic), full address, phone, website, hours (Mon-Sat 9AM-6PM)."
    },
    {
      title: "Add Services & Attributes",
      desc: "List: AI Pain Diagnosis, Knee Osteoarthritis Treatment, Back Pain Treatment, Sciatica Treatment, Phytotherapy, Bio-Musculo Rehab. Add attributes: Wheelchair accessible, Free parking, Appointments required."
    },
    {
      title: "Upload High-Quality Photos",
      desc: "Add 10+ photos: Clinic exterior, waiting area, treatment rooms, staff, equipment. Photos increase engagement by 42%."
    },
    {
      title: "Write Compelling Description",
      desc: "Use keywords naturally: 'AI-powered pain management clinic specializing in non-surgical treatment for knee pain, back pain, arthritis, sciatica. 97% diagnostic accuracy using advanced biomarker testing. Avoid surgery with natural healing protocols.'"
    },
    {
      title: "Set Up Booking & Messaging",
      desc: "Enable appointment booking through Google. Add messaging to answer queries instantly. Link to your website's booking page."
    },
    {
      title: "Verify Your Business",
      desc: "Complete verification via postcard, phone, or email. Verified businesses rank higher and appear in Maps."
    },
    {
      title: "Get & Respond to Reviews",
      desc: "Ask satisfied patients for reviews. Respond to ALL reviews within 24 hours. Reviews are the #1 local SEO factor."
    },
    {
      title: "Post Weekly Updates",
      desc: "Share updates about treatments, success stories, offers (₹990 assessment). Posts keep your listing active and engaging."
    },
    {
      title: "Add Q&A",
      desc: "Pre-populate with FAQs: 'What conditions do you treat?', 'Do you accept insurance?', 'What's the success rate?'"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center px-4 py-2 bg-green-100 rounded-full text-green-800 text-sm font-semibold mb-4">
            <MapPin className="w-4 h-4 mr-2" />
            Critical for Local SEO
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Google Business Profile Setup Guide
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Setting up Google Business Profiles is the #1 priority for local search visibility. 
            76% of local searches result in a phone call within 24 hours.
          </p>
        </div>

        {/* Location Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {locations.map((loc, index) => (
            <Card key={index} className="border-2 border-green-200">
              <CardHeader>
                <CardTitle className="flex items-center text-lg">
                  <Building2 className="w-5 h-5 mr-2 text-green-600" />
                  {loc.name}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-gray-600">
                <p><strong>Address:</strong> {loc.address}</p>
                <p className="flex items-center">
                  <Phone className="w-4 h-4 mr-2 text-green-600" />
                  {loc.phone}
                </p>
                <p><strong>Category:</strong> {loc.category}</p>
                <div className="pt-2">
                  <p className="text-xs font-semibold text-gray-700 mb-1">Target Keywords:</p>
                  <p className="text-xs text-gray-500">{loc.keywords}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Setup Steps */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-2xl">Complete Setup Checklist</CardTitle>
            <p className="text-gray-600">Follow these steps for each of your 3 clinic locations</p>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {setupSteps.map((step, index) => (
                <div key={index} className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg">
                  <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 mb-1">{step.title}</h3>
                    <p className="text-sm text-gray-600">{step.desc}</p>
                    {step.link && (
                      <a 
                        href={step.link} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-green-600 hover:text-green-700 text-sm font-medium inline-flex items-center mt-2"
                      >
                        Open Google Business <ExternalLink className="w-3 h-3 ml-1" />
                      </a>
                    )}
                  </div>
                  <Check className="w-5 h-5 text-gray-300 flex-shrink-0" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Why It Matters */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Star className="w-5 h-5 mr-2 text-yellow-500" />
              Why Google Business Profile is Critical
            </CardTitle>
          </CardHeader>
          <CardContent className="grid md:grid-cols-2 gap-4 text-sm">
            <div className="flex items-start gap-2">
              <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">Appears in Google Maps</p>
                <p className="text-gray-600">Show up when people search "pain clinic near me"</p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">Local Pack Rankings</p>
                <p className="text-gray-600">Rank in the top 3 local results for your area</p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">Direct Calls & Directions</p>
                <p className="text-gray-600">Patients can call or navigate directly from search</p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">Trust & Credibility</p>
                <p className="text-gray-600">Reviews and ratings build instant trust</p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">Free Advertising</p>
                <p className="text-gray-600">Google promotes your business in relevant searches</p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">Analytics & Insights</p>
                <p className="text-gray-600">See how people find you and what they search</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="mt-8 p-6 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-200">
          <h3 className="text-lg font-bold text-gray-900 mb-2">🎯 Expected Impact</h3>
          <p className="text-gray-700 mb-4">
            Once all 3 locations are set up and optimized, you can expect:
          </p>
          <ul className="space-y-2 text-sm text-gray-700">
            <li className="flex items-start gap-2">
              <Check className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
              <span><strong>300-500% increase</strong> in local search visibility within 2-4 weeks</span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
              <span><strong>40-60 additional calls</strong> per month from Google Maps alone</span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
              <span><strong>Top 3 ranking</strong> for "pain clinic near me" in your service areas</span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
              <span><strong>Significantly more</strong> walk-in patients and appointment requests</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}