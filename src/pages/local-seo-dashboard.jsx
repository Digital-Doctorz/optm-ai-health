
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { User } from '../entities/User';
import { createPageUrl } from '@/utils';
import LocalSEODashboard from '../components/LocalSEODashboard';
import ReviewManagementSystem from '../components/ReviewManagementSystem';
import GoogleBusinessProfileOptimizer from '../components/GoogleBusinessProfileOptimizer';
import LocalBlogContentManager from '../components/LocalBlogContentManager';
import { 
  TrendingUp, 
  Search, 
  Star,
  AlertCircle,
  CheckCircle,
  MessageCircle, // New import for Reviews tab icon
  Globe,         // New import for Google Business tab icon
  BookOpen       // New import for Local Content tab icon
} from 'lucide-react';

export default function LocalSEODashboardPage() {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    const checkUserAndLoad = async () => {
      try {
        const currentUser = await User.me();
        setUser(currentUser);
      } catch (error) {
        // Redirect to home if not logged in
        window.location.href = createPageUrl('Home');
      }
      setIsLoading(false);
    };
    checkUserAndLoad();
  }, []);

  const seoTasks = [
    {
      id: 1,
      title: "Update Google Business Profile photos",
      priority: "High",
      status: "pending",
      location: "All locations",
      description: "Add recent clinic photos and team images to improve GBP engagement"
    },
    {
      id: 2,
      title: "Respond to recent reviews",
      priority: "Medium",
      status: "in-progress",
      location: "Delhi",
      description: "12 new reviews need professional responses"
    },
    {
      id: 3,
      title: "Optimize Kolkata location page",
      priority: "High",
      status: "pending",
      location: "Kolkata",
      description: "Add more local keywords and patient testimonials"
    },
    {
      id: 4,
      title: "Update NAP consistency",
      priority: "Medium",
      status: "completed",
      location: "Panchkula",
      description: "Ensure consistent business information across all directories"
    }
  ];

  const keywordRankings = [
    { keyword: "pain management clinic delhi", position: 3, change: "+2", volume: 1200 },
    { keyword: "chronic pain treatment kolkata", position: 5, change: "+1", volume: 800 },
    { keyword: "ai pain diagnosis panchkula", position: 2, change: "0", volume: 600 },
    { keyword: "natural pain relief delhi", position: 7, change: "-1", volume: 900 },
    { keyword: "biomarker testing kolkata", position: 4, change: "+3", volume: 450 }
  ];

  const competitorAnalysis = [
    {
      name: "Delhi Pain Clinic",
      location: "Delhi",
      ranking: 1,
      reviews: 234,
      rating: 4.2,
      strengths: ["High review count", "Long establishment"]
    },
    {
      name: "Kolkata Ortho Center",
      location: "Kolkata", 
      ranking: 2,
      reviews: 189,
      rating: 4.5,
      strengths: ["Great ratings", "Multiple locations"]
    },
    {
      name: "Punjab Pain Institute",
      location: "Panchkula",
      ranking: 3,
      reviews: 156,
      rating: 4.1,
      strengths: ["Local presence", "Specialized services"]
    }
  ];

  if (isLoading || !user) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p>Loading Local SEO Dashboard...</p>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
    >
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900">Local SEO Command Center</h1>
        <p className="text-lg text-gray-600 mt-2">Complete local search optimization and management suite for all clinic locations.</p>
      </div>

      {/* Enhanced Navigation Tabs */}
      <div className="flex space-x-1 bg-gray-100 rounded-xl p-1 mb-8">
        {[
          { id: 'overview', label: 'Overview', icon: TrendingUp },
          { id: 'rankings', label: 'Rankings', icon: Search },
          { id: 'reviews', label: 'Reviews', icon: MessageCircle },
          { id: 'gbp', label: 'Google Business', icon: Globe },
          { id: 'content', label: 'Local Content', icon: BookOpen },
          { id: 'tasks', label: 'SEO Tasks', icon: AlertCircle }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center px-4 py-3 rounded-lg font-medium transition-all duration-200 ${
              activeTab === tab.id
                ? 'bg-white text-green-700 shadow-md'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <tab.icon className="w-4 h-4 mr-2" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <div>
          <LocalSEODashboard />
        </div>
      )}

      {activeTab === 'reviews' && (
        <ReviewManagementSystem />
      )}

      {activeTab === 'gbp' && (
        <GoogleBusinessProfileOptimizer />
      )}

      {activeTab === 'content' && (
        <LocalBlogContentManager />
      )}

      {/* Rankings Tab */}
      {activeTab === 'rankings' && (
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h3 className="text-xl font-bold text-gray-900 mb-6">Keyword Rankings</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4">Keyword</th>
                  <th className="text-center py-3 px-4">Position</th>
                  <th className="text-center py-3 px-4">Change</th>
                  <th className="text-center py-3 px-4">Search Volume</th>
                  <th className="text-center py-3 px-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {keywordRankings.map((keyword, index) => (
                  <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-4 px-4 font-medium">{keyword.keyword}</td>
                    <td className="text-center py-4 px-4">
                      <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-semibold">
                        #{keyword.position}
                      </span>
                    </td>
                    <td className="text-center py-4 px-4">
                      <span className={`text-sm font-semibold ${
                        keyword.change.includes('+') ? 'text-green-600' :
                        keyword.change.includes('-') ? 'text-red-600' : 'text-gray-600'
                      }`}>
                        {keyword.change !== '0' ? keyword.change : 'â€”'}
                      </span>
                    </td>
                    <td className="text-center py-4 px-4 text-gray-600">
                      {keyword.volume.toLocaleString()}/mo
                    </td>
                    <td className="text-center py-4 px-4">
                      <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                        Optimize
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SEO Tasks Tab */}
      {activeTab === 'tasks' && (
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-gray-900">SEO Tasks</h3>
            <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors">
              Add New Task
            </button>
          </div>
          
          <div className="space-y-4">
            {seoTasks.map((task) => (
              <div key={task.id} className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h4 className="font-semibold text-gray-900">{task.title}</h4>
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        task.priority === 'High' ? 'bg-red-100 text-red-800' :
                        task.priority === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-green-100 text-green-800'
                      }`}>
                        {task.priority}
                      </span>
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        task.status === 'completed' ? 'bg-green-100 text-green-800' :
                        task.status === 'in-progress' ? 'bg-blue-100 text-blue-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {task.status.replace('-', ' ')}
                      </span>
                    </div>
                    <p className="text-gray-600 mb-2">{task.description}</p>
                    <p className="text-sm text-gray-500">Location: {task.location}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    {task.status === 'completed' ? (
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    ) : (
                      <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                        Mark Complete
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Competitors Tab (Note: This tab is no longer accessible via the main navigation buttons per the outline) */}
      {activeTab === 'competitors' && (
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h3 className="text-xl font-bold text-gray-900 mb-6">Competitor Analysis</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {competitorAnalysis.map((competitor, index) => (
              <div key={index} className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-semibold text-gray-900">{competitor.name}</h4>
                  <span className="text-sm text-gray-500">Rank #{competitor.ranking}</span>
                </div>
                
                <div className="space-y-3 mb-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Location:</span>
                    <span className="font-medium">{competitor.location}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Reviews:</span>
                    <span className="font-medium">{competitor.reviews}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Rating:</span>
                    <div className="flex items-center">
                      <Star className="w-4 h-4 text-yellow-400 fill-current mr-1" />
                      <span className="font-medium">{competitor.rating}</span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <p className="text-sm font-medium text-gray-700 mb-2">Key Strengths:</p>
                  <ul className="text-sm text-gray-600 space-y-1">
                    {competitor.strengths.map((strength, idx) => (
                      <li key={idx} className="flex items-center">
                        <CheckCircle className="w-3 h-3 text-green-500 mr-2" />
                        {strength}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
}


