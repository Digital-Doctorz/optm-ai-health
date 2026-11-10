import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, MapPin, Users, Star, Calendar } from 'lucide-react';

export default function LocalSEODashboard() {
  const [seoMetrics, setSeoMetrics] = useState({
    localRankings: {
      delhi: { position: 3, change: '+2' },
      kolkata: { position: 5, change: '+1' },
      panchkula: { position: 2, change: '0' }
    },
    localTraffic: {
      total: 15420,
      growth: '+23%'
    },
    reviews: {
      average: 4.9,
      total: 847,
      recent: 12
    },
    appointments: {
      thisMonth: 234,
      growth: '+18%'
    }
  });

  const locations = [
    {
      name: 'Delhi - South Extension',
      ranking: seoMetrics.localRankings.delhi,
      traffic: 6200,
      reviews: 324,
      phone: '+91-11-4059-5555'
    },
    {
      name: 'Kolkata - Gariahat', 
      ranking: seoMetrics.localRankings.kolkata,
      traffic: 4800,
      reviews: 287,
      phone: '+91-9555-9555-95'
    },
    {
      name: 'Panchkula - Sector 11',
      ranking: seoMetrics.localRankings.panchkula,
      traffic: 4420,
      reviews: 236,
      phone: '+91-172-505-5555'
    }
  ];

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold text-gray-900">Local SEO Performance Dashboard</h2>
        <div className="flex items-center text-green-600">
          <TrendingUp className="w-5 h-5 mr-2" />
          <span className="font-semibold">Overall Growth: +21%</span>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-600 text-sm font-medium">Local Traffic</p>
              <p className="text-2xl font-bold text-blue-900">{seoMetrics.localTraffic.total.toLocaleString()}</p>
              <p className="text-green-600 text-sm font-semibold">{seoMetrics.localTraffic.growth}</p>
            </div>
            <Users className="w-8 h-8 text-blue-600" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-600 text-sm font-medium">Avg. Rating</p>
              <p className="text-2xl font-bold text-green-900">{seoMetrics.reviews.average}</p>
              <p className="text-gray-600 text-sm">{seoMetrics.reviews.total} reviews</p>
            </div>
            <Star className="w-8 h-8 text-green-600" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-50 to-purple-100 rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-600 text-sm font-medium">Appointments</p>
              <p className="text-2xl font-bold text-purple-900">{seoMetrics.appointments.thisMonth}</p>
              <p className="text-green-600 text-sm font-semibold">{seoMetrics.appointments.growth}</p>
            </div>
            <Calendar className="w-8 h-8 text-purple-600" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-50 to-orange-100 rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-orange-600 text-sm font-medium">Avg. Position</p>
              <p className="text-2xl font-bold text-orange-900">3.3</p>
              <p className="text-green-600 text-sm font-semibold">↑ Improving</p>
            </div>
            <MapPin className="w-8 h-8 text-orange-600" />
          </div>
        </div>
      </div>

      {/* Location Performance */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Location Performance</h3>
        {locations.map((location, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-gray-50 rounded-xl p-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-semibold text-gray-900">{location.name}</h4>
                <p className="text-sm text-gray-600">{location.phone}</p>
              </div>
              <div className="flex space-x-6 text-center">
                <div>
                  <p className="text-xs text-gray-500">Search Ranking</p>
                  <p className="text-lg font-bold text-gray-900">#{location.ranking.position}</p>
                  <span className={`text-xs font-semibold ${
                    location.ranking.change.includes('+') ? 'text-green-600' : 
                    location.ranking.change.includes('-') ? 'text-red-600' : 'text-gray-600'
                  }`}>
                    {location.ranking.change !== '0' && location.ranking.change}
                  </span>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Monthly Traffic</p>
                  <p className="text-lg font-bold text-gray-900">{location.traffic.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Reviews</p>
                  <p className="text-lg font-bold text-gray-900">{location.reviews}</p>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}