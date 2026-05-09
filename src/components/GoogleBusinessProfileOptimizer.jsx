import React, { useState } from 'react';
import { 
  MapPin, 
  Camera, 
  Star, 
  Phone, 
  Globe, 
  MessageCircle,
  CheckCircle,
  AlertTriangle,
  TrendingUp,
  Eye
} from 'lucide-react';

export default function GoogleBusinessProfileOptimizer() {
  const [activeLocation, setActiveLocation] = useState('delhi');

  const locations = {
    delhi: {
      name: "OPTM Healthcare Delhi",
      address: "F,38 BLOCK-F, South Extension - 1, New Delhi - 110049",
      phone: "+91-11-4059-5555",
      website: "https://www.optmhealthcare.com/pain-management-delhi",
      category: "Pain Management Clinic",
      hours: {
        monday: "9:00 AM - 6:00 PM",
        tuesday: "9:00 AM - 6:00 PM", 
        wednesday: "9:00 AM - 6:00 PM",
        thursday: "9:00 AM - 6:00 PM",
        friday: "9:00 AM - 6:00 PM",
        saturday: "9:00 AM - 6:00 PM",
        sunday: "Closed"
      },
      services: [
        "AI Pain Diagnosis",
        "Biomarker Testing", 
        "Natural Pain Treatment",
        "Chronic Pain Management",
        "Phytotherapy",
        "Movement RX Therapy"
      ],
      keywords: [
        "pain management clinic delhi",
        "chronic pain treatment delhi", 
        "AI pain diagnosis delhi",
        "natural pain relief delhi",
        "biomarker testing delhi"
      ],
      photos: {
        needed: 25,
        current: 12,
        types: ["Exterior", "Interior", "Team", "Equipment", "Patients", "Logo"]
      },
      reviews: {
        total: 342,
        rating: 4.9,
        recent: 15,
        needResponse: 8
      }
    },
    kolkata: {
      name: "OPTM Healthcare Kolkata",
      address: "145, Rash Behari Avenue, Gariahat, Kolkata - 700029",
      phone: "+91-33-4008-5555",
      website: "https://www.optmhealthcare.com/pain-management-kolkata",
      category: "Pain Management Clinic",
      hours: {
        monday: "10:00 AM - 8:00 PM",
        tuesday: "10:00 AM - 8:00 PM",
        wednesday: "10:00 AM - 8:00 PM", 
        thursday: "10:00 AM - 8:00 PM",
        friday: "10:00 AM - 8:00 PM",
        saturday: "10:00 AM - 8:00 PM",
        sunday: "Closed"
      },
      services: [
        "AI Pain Diagnosis",
        "Biomarker Testing",
        "Natural Pain Treatment", 
        "Chronic Pain Management",
        "Phytotherapy",
        "Movement RX Therapy"
      ],
      keywords: [
        "pain management clinic kolkata",
        "chronic pain treatment gariahat",
        "AI pain diagnosis kolkata", 
        "natural pain relief kolkata",
        "biomarker testing kolkata"
      ],
      photos: {
        needed: 25,
        current: 9,
        types: ["Exterior", "Interior", "Team", "Equipment", "Patients", "Logo"]
      },
      reviews: {
        total: 287,
        rating: 4.9,
        recent: 12,
        needResponse: 6
      }
    },
    mohali: {
      name: "OPTM Healthcare Mohali",
      address: "JQFC+WHC BLOCK-H, 7614, Gamada, Gmada Aerocity, Mohali - 140306",
      phone: "+91-172-505-5555", 
      website: "https://www.optmhealthcare.com/pain-management-mohali",
      category: "Pain Management Clinic",
      hours: {
        monday: "9:30 AM - 6:30 PM",
        tuesday: "9:30 AM - 6:30 PM",
        wednesday: "9:30 AM - 6:30 PM",
        thursday: "9:30 AM - 6:30 PM", 
        friday: "9:30 AM - 6:30 PM",
        saturday: "9:30 AM - 6:30 PM",
        sunday: "Closed"
      },
      services: [
        "AI Pain Diagnosis",
        "Biomarker Testing",
        "Natural Pain Treatment",
        "Chronic Pain Management", 
        "Phytotherapy",
        "Movement RX Therapy"
      ],
      keywords: [
        "pain management clinic mohali",
        "chronic pain treatment punjab",
        "AI pain diagnosis mohali",
        "natural pain relief mohali", 
        "biomarker testing mohali"
      ],
      photos: {
        needed: 25,
        current: 7,
        types: ["Exterior", "Interior", "Team", "Equipment", "Patients", "Logo"]
      },
      reviews: {
        total: 198,
        rating: 4.8,
        recent: 8,
        needResponse: 4
      }
    }
  };

  const currentLocation = locations[activeLocation];

  const optimizationTasks = [
    {
      title: "Complete Business Information",
      status: "completed",
      description: "All NAP details, categories, and attributes are properly filled",
      impact: "High"
    },
    {
      title: "Upload High-Quality Photos", 
      status: "pending",
      description: `Need ${currentLocation.photos.needed - currentLocation.photos.current} more professional photos`,
      impact: "High"
    },
    {
      title: "Respond to Recent Reviews",
      status: "pending", 
      description: `${currentLocation.reviews.needResponse} reviews need professional responses`,
      impact: "Medium"
    },
    {
      title: "Add Service-Specific Keywords",
      status: "in-progress",
      description: "Optimize services descriptions with local keywords",
      impact: "High"
    },
    {
      title: "Regular Posts & Updates",
      status: "pending",
      description: "Weekly posts about treatments, success stories, and health tips",
      impact: "Medium"
    },
    {
      title: "Q&A Section Optimization", 
      status: "pending",
      description: "Add and answer frequently asked questions",
      impact: "Low"
    }
  ];

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold text-gray-900">Google Business Profile Optimization</h2>
        <div className="flex items-center text-blue-600">
          <Globe className="w-5 h-5 mr-2" />
          <span className="font-semibold">Multi-Location Management</span>
        </div>
      </div>

      {/* Location Tabs */}
      <div className="flex space-x-1 bg-gray-100 rounded-xl p-1 mb-8">
        {Object.entries(locations).map(([key, location]) => (
          <button
            key={key}
            onClick={() => setActiveLocation(key)}
            className={`flex-1 px-4 py-3 rounded-lg font-medium transition-all duration-200 ${
              activeLocation === key
                ? 'bg-white text-blue-700 shadow-md'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            {location.name.split(' ')[2]} {/* Gets Delhi/Kolkata/Mohali */}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Current Status */}
        <div className="space-y-6">
          <h3 className="text-xl font-bold text-gray-900">Current Profile Status</h3>
          
          <div className="bg-gray-50 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-semibold text-gray-900">Business Information</h4>
              <CheckCircle className="w-5 h-5 text-green-600" />
            </div>
            <div className="space-y-2 text-sm">
              <p><span className="font-medium">Name:</span> {currentLocation.name}</p>
              <p><span className="font-medium">Address:</span> {currentLocation.address}</p>
              <p><span className="font-medium">Phone:</span> {currentLocation.phone}</p>
              <p><span className="font-medium">Category:</span> {currentLocation.category}</p>
              <p><span className="font-medium">Website:</span> {currentLocation.website}</p>
            </div>
          </div>

          <div className="bg-gray-50 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-semibold text-gray-900">Photos & Media</h4>
              {currentLocation.photos.current < currentLocation.photos.needed ? 
                <AlertTriangle className="w-5 h-5 text-yellow-600" /> :
                <CheckCircle className="w-5 h-5 text-green-600" />
              }
            </div>
            <div className="space-y-2 text-sm">
              <p><span className="font-medium">Current Photos:</span> {currentLocation.photos.current}</p>
              <p><span className="font-medium">Recommended:</span> {currentLocation.photos.needed}</p>
              <p><span className="font-medium">Missing:</span> {currentLocation.photos.needed - currentLocation.photos.current} photos</p>
              <div className="mt-3">
                <p className="font-medium mb-1">Photo Types Needed:</p>
                <div className="flex flex-wrap gap-1">
                  {currentLocation.photos.types.map((type, index) => (
                    <span key={index} className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">
                      {type}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-semibold text-gray-900">Reviews & Ratings</h4>
              <div className="flex items-center">
                <Star className="w-4 h-4 text-yellow-400 fill-current mr-1" />
                <span className="font-semibold">{currentLocation.reviews.rating}</span>
              </div>
            </div>
            <div className="space-y-2 text-sm">
              <p><span className="font-medium">Total Reviews:</span> {currentLocation.reviews.total}</p>
              <p><span className="font-medium">Average Rating:</span> {currentLocation.reviews.rating}/5.0</p>
              <p><span className="font-medium">Recent Reviews:</span> {currentLocation.reviews.recent} this month</p>
              <p><span className="font-medium">Need Response:</span> {currentLocation.reviews.needResponse} reviews</p>
            </div>
          </div>
        </div>

        {/* Optimization Tasks */}
        <div className="space-y-6">
          <h3 className="text-xl font-bold text-gray-900">Optimization Tasks</h3>
          
          <div className="space-y-4">
            {optimizationTasks.map((task, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-4">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-semibold text-gray-900">{task.title}</h4>
                  <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                    task.status === 'completed' ? 'bg-green-100 text-green-800' :
                    task.status === 'in-progress' ? 'bg-blue-100 text-blue-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {task.status.replace('-', ' ')}
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-2">{task.description}</p>
                <div className="flex items-center justify-between">
                  <span className={`text-xs font-semibold ${
                    task.impact === 'High' ? 'text-red-600' :
                    task.impact === 'Medium' ? 'text-yellow-600' :
                    'text-green-600'
                  }`}>
                    {task.impact} Impact
                  </span>
                  {task.status !== 'completed' && (
                    <button className="text-blue-600 hover:text-blue-800 text-xs font-medium">
                      Start Task
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Quick Actions */}
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6">
            <h4 className="font-semibold text-gray-900 mb-4">Quick Actions</h4>
            <div className="space-y-3">
              <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center">
                <Camera className="w-4 h-4 mr-2" />
                Upload Photos
              </button>
              <button className="w-full bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center">
                <MessageCircle className="w-4 h-4 mr-2" />
                Respond to Reviews
              </button>
              <button className="w-full bg-purple-600 text-white py-2 px-4 rounded-lg hover:bg-purple-700 transition-colors flex items-center justify-center">
                <TrendingUp className="w-4 h-4 mr-2" />
                Create Weekly Post
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Performance Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-blue-50 rounded-xl p-4 text-center">
          <Eye className="w-8 h-8 text-blue-600 mx-auto mb-2" />
          <p className="text-2xl font-bold text-blue-900">2,400</p>
          <p className="text-blue-600 text-sm">Monthly Views</p>
        </div>
        <div className="bg-green-50 rounded-xl p-4 text-center">
          <Phone className="w-8 h-8 text-green-600 mx-auto mb-2" />
          <p className="text-2xl font-bold text-green-900">180</p>
          <p className="text-green-600 text-sm">Phone Calls</p>
        </div>
        <div className="bg-purple-50 rounded-xl p-4 text-center">
          <MapPin className="w-8 h-8 text-purple-600 mx-auto mb-2" />
          <p className="text-2xl font-bold text-purple-900">95</p>
          <p className="text-purple-600 text-sm">Direction Requests</p>
        </div>
        <div className="bg-yellow-50 rounded-xl p-4 text-center">
          <Globe className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
          <p className="text-2xl font-bold text-yellow-900">420</p>
          <p className="text-yellow-600 text-sm">Website Clicks</p>
        </div>
      </div>
    </div>
  );
}