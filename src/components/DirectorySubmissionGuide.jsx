import React from 'react';
import { Globe, Check, ExternalLink, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

/**
 * Guide for submitting to online healthcare directories
 * Increases online presence and backlinks for SEO
 */
export default function DirectorySubmissionGuide() {
  const directories = [
    {
      name: "Practo",
      url: "https://www.practo.com/",
      category: "Healthcare",
      priority: "Critical",
      impact: "High traffic, patient bookings",
      why: "#1 healthcare platform in India - essential for visibility"
    },
    {
      name: "Justdial",
      url: "https://www.justdial.com/",
      category: "Local Business",
      priority: "Critical",
      impact: "Local search dominance",
      why: "Dominates local search in India - massive reach"
    },
    {
      name: "Sulekha",
      url: "https://www.sulekha.com/",
      category: "Healthcare Services",
      priority: "High",
      impact: "Targeted local leads",
      why: "Strong local presence, especially in metros"
    },
    {
      name: "Lybrate",
      url: "https://www.lybrate.com/",
      category: "Doctors & Clinics",
      priority: "High",
      impact: "Patient consultations",
      why: "Medical-specific platform with high trust"
    },
    {
      name: "Credihealth",
      url: "https://www.credihealth.com/",
      category: "Healthcare",
      priority: "High",
      impact: "Quality patient leads",
      why: "Focuses on premium healthcare services"
    },
    {
      name: "BookMyDoctor",
      url: "https://www.bookmydoctor.com/",
      category: "Medical Directory",
      priority: "Medium",
      impact: "Additional bookings",
      why: "Appointment-focused platform"
    },
    {
      name: "Healthgrades",
      url: "https://www.healthgrades.com/",
      category: "International",
      priority: "Medium",
      impact: "Credibility boost",
      why: "International recognition and backlinks"
    },
    {
      name: "India Mart (Healthcare)",
      url: "https://www.indiamart.com/",
      category: "B2B Healthcare",
      priority: "Medium",
      impact: "Business inquiries",
      why: "B2B visibility for bulk/corporate inquiries"
    },
    {
      name: "96 Yellow Pages",
      url: "https://www.96yellow.com/",
      category: "Business Directory",
      priority: "Medium",
      impact: "SEO backlinks",
      why: "Established directory with good domain authority"
    },
    {
      name: "Ask Laila",
      url: "https://www.asklaila.com/",
      category: "Local Services",
      priority: "Low",
      impact: "Additional visibility",
      why: "Growing local search platform"
    }
  ];

  const submissionChecklist = [
    "Use consistent NAP (Name, Address, Phone) across all directories",
    "Business Name: OPTM Healthcare - [City] Pain Management Clinic",
    "Category: Pain Management Clinic / Physiotherapy / Alternative Medicine",
    "Description: AI-powered non-surgical pain management. Specializing in knee pain, back pain, arthritis, sciatica. 97% diagnostic accuracy. Natural healing without surgery. Serving [City] since [Year].",
    "Services: AI Pain Diagnosis (₹990), Knee Osteoarthritis Treatment, Chronic Back Pain, Sciatica, Phytotherapy, Bio-Musculo Rehab",
    "Upload same photos across all platforms for brand consistency",
    "Add website URL: https://www.optmhealthcare.com",
    "Link to social media profiles (Facebook, Instagram, LinkedIn)",
    "Include keywords naturally in description without stuffing",
    "Request patient reviews on each platform"
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center px-4 py-2 bg-blue-100 rounded-full text-blue-800 text-sm font-semibold mb-4">
            <Globe className="w-4 h-4 mr-2" />
            Expand Your Online Presence
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Healthcare Directory Submission Guide
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            List your clinic in India's top healthcare directories to increase visibility, 
            build backlinks, and attract more patients.
          </p>
        </div>

        {/* Priority Directories */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Top Healthcare Directories in India</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {directories.map((dir, index) => (
              <Card key={index} className={`${
                dir.priority === 'Critical' ? 'border-2 border-red-300 bg-red-50/30' :
                dir.priority === 'High' ? 'border-2 border-orange-300 bg-orange-50/30' :
                'border border-gray-200'
              }`}>
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{dir.name}</CardTitle>
                      <p className="text-sm text-gray-600 mt-1">{dir.category}</p>
                    </div>
                    <span className={`px-2 py-1 rounded text-xs font-semibold ${
                      dir.priority === 'Critical' ? 'bg-red-100 text-red-800' :
                      dir.priority === 'High' ? 'bg-orange-100 text-orange-800' :
                      'bg-blue-100 text-blue-800'
                    }`}>
                      {dir.priority}
                    </span>
                  </div>
                </CardHeader>
                <CardContent className="space-y-2">
                  <p className="text-sm text-gray-700">
                    <strong>Impact:</strong> {dir.impact}
                  </p>
                  <p className="text-sm text-gray-600">{dir.why}</p>
                  <a 
                    href={dir.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-sm text-green-600 hover:text-green-700 font-medium mt-2"
                  >
                    Visit Directory <ExternalLink className="w-3 h-3 ml-1" />
                  </a>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Submission Checklist */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-2xl">Submission Best Practices</CardTitle>
            <p className="text-gray-600">Ensure consistency across all directory listings</p>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {submissionChecklist.map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <p className="text-gray-700">{item}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Expected Results */}
        <div className="bg-gradient-to-br from-green-600 to-emerald-700 rounded-xl p-8 text-white">
          <div className="flex items-center mb-4">
            <TrendingUp className="w-6 h-6 mr-2" />
            <h3 className="text-2xl font-bold">Expected Results</h3>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <div className="text-3xl font-bold mb-2">200-400%</div>
              <p className="text-green-100">Increase in organic traffic from directory backlinks</p>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">50-100</div>
              <p className="text-green-100">Additional patient inquiries per month</p>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">Top 5</div>
              <p className="text-green-100">Rankings for local pain management searches</p>
            </div>
          </div>
          <p className="mt-6 text-green-100 text-sm">
            💡 Pro Tip: Submit to all Critical and High priority directories first. Complete within 1 week for fastest results.
          </p>
        </div>
      </div>
    </div>
  );
}