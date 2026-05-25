import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Edit3, 
  Eye, 
  Calendar, 
  MapPin, 
  TrendingUp,
  Plus,
  BookOpen
} from 'lucide-react';

export default function LocalBlogContentManager() {
  const [activeTab, setActiveTab] = useState('published');
  const [selectedLocation, setSelectedLocation] = useState('all');

  const blogPosts = {
    published: [
      {
        id: 1,
        title: "Top 10 Chronic Pain Management Clinics in Delhi: Why OPTM Healthcare Leads",
        location: "Delhi",
        category: "Local Guide",
        publishDate: "2024-01-15",
        views: 2400,
        keywords: ["pain management clinic delhi", "chronic pain treatment delhi", "best pain doctor delhi"],
        excerpt: "Comprehensive guide to Delhi's top pain management clinics, featuring advanced AI diagnostics and natural treatment options in South Extension.",
        status: "Published",
        localSEO: "High"
      },
      {
        id: 2,
        title: "Biomarker Testing in Kolkata: Revolutionary Pain Diagnosis at Gariahat",
        location: "Kolkata", 
        category: "Medical Technology",
        publishDate: "2024-01-12",
        views: 1800,
        keywords: ["biomarker testing kolkata", "pain diagnosis gariahat", "AI medical testing kolkata"],
        excerpt: "Discover how advanced biomarker testing at our Rash Behari Avenue clinic is revolutionizing chronic pain diagnosis in Kolkata.",
        status: "Published",
        localSEO: "High"
      },
      {
        id: 3,
        title: "Natural Pain Relief in Punjab: Phytotherapy Success Stories from Panchkula",
        location: "Panchkula",
        category: "Treatment Stories", 
        publishDate: "2024-01-10",
        views: 1200,
        keywords: ["natural pain relief punjab", "phytotherapy panchkula", "drug-free treatment punjab"],
        excerpt: "Real patient success stories from our Panchkula clinic showcasing the effectiveness of natural, drug-free pain management.",
        status: "Published",
        localSEO: "Medium"
      }
    ],
    drafts: [
      {
        id: 4,
        title: "Complete Guide to Chronic Back Pain Treatment in Delhi NCR",
        location: "Delhi",
        category: "Treatment Guide",
        lastEdited: "2024-01-14", 
        progress: "80%",
        keywords: ["back pain treatment delhi", "chronic back pain ncr", "spinal pain management delhi"],
        excerpt: "Comprehensive guide covering causes, symptoms, and advanced treatment options for chronic back pain in Delhi NCR region.",
        status: "Draft",
        localSEO: "High"
      },
      {
        id: 5,
        title: "Why Kolkata Patients Choose Natural Pain Management Over Surgery",
        location: "Kolkata",
        category: "Patient Education",
        lastEdited: "2024-01-13",
        progress: "60%", 
        keywords: ["non-surgical pain treatment kolkata", "natural healing kolkata", "avoid surgery kolkata"],
        excerpt: "Educational content explaining the benefits of natural pain management approaches available in Kolkata.",
        status: "Draft",
        localSEO: "Medium"
      }
    ],
    planned: [
      {
        id: 6,
        title: "AI vs Traditional Pain Diagnosis: A Comparison for Punjab Patients",
        location: "Panchkula",
        category: "Technology Comparison",
        plannedDate: "2024-01-25",
        keywords: ["AI pain diagnosis punjab", "modern vs traditional treatment", "medical technology punjab"],
        excerpt: "Detailed comparison of AI-powered diagnostic methods versus traditional approaches for Punjab patients.",
        status: "Planned",
        localSEO: "High",
        contentOutline: [
          "Traditional diagnostic limitations",
          "AI-powered biomarker testing advantages", 
          "Cost-benefit analysis for patients",
          "Success rate comparisons",
          "Patient testimonials"
        ]
      }
    ]
  };

  const contentIdeas = [
    {
      location: "Delhi",
      ideas: [
        "Best Physiotherapy Centers in South Extension",
        "Chronic Pain Support Groups in Delhi NCR", 
        "Insurance Coverage for Pain Management in Delhi",
        "Seasonal Pain Management: Delhi Weather Impact",
        "Corporate Wellness Programs for Delhi Offices"
      ]
    },
    {
      location: "Kolkata", 
      ideas: [
        "Traditional Bengali Medicine vs Modern Pain Treatment",
        "Pain Management During Kolkata Monsoons",
        "Elderly Care: Pain Management in Bengali Families",
        "Sports Injury Treatment for Kolkata Athletes",
        "Mental Health and Chronic Pain in Kolkata"
      ]
    },
    {
      location: "Panchkula",
      ideas: [
        "Farm Workers and Back Pain: Punjab-Specific Solutions",
        "Postural Problems in IT Professionals: Panchkula Focus", 
        "Traditional Ayurveda vs Modern Pain Management",
        "Sports Medicine for Punjab Athletes",
        "Women's Health: Pain Management During Pregnancy"
      ]
    }
  ];

  const [newPostForm, setNewPostForm] = useState({
    title: '',
    location: 'Delhi',
    category: 'Treatment Guide',
    keywords: '',
    excerpt: ''
  });

  const allPosts = [...blogPosts.published, ...blogPosts.drafts, ...blogPosts.planned];
  const filteredPosts = allPosts.filter(post => {
    const matchesLocation = selectedLocation === 'all' || post.location === selectedLocation;
    const matchesTab = activeTab === 'all' || post.status.toLowerCase() === activeTab;
    return matchesLocation && matchesTab;
  });

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold text-gray-900">Local Blog Content Manager</h2>
        <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
          <Plus className="w-4 h-4 mr-2" />
          New Post
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <select
          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          value={selectedLocation}
          onChange={(e) => setSelectedLocation(e.target.value)}
        >
          <option value="all">All Locations</option>
          <option value="Delhi">Delhi</option>
          <option value="Kolkata">Kolkata</option>
          <option value="Panchkula">Panchkula</option>
        </select>
        
        <select
          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          value={activeTab}
          onChange={(e) => setActiveTab(e.target.value)}
        >
          <option value="all">All Status</option>
          <option value="published">Published</option>
          <option value="draft">Drafts</option>
          <option value="planned">Planned</option>
        </select>
      </div>

      {/* Content Performance Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-blue-50 rounded-xl p-4">
          <div className="flex items-center justify-between mb-2">
            <BookOpen className="w-6 h-6 text-blue-600" />
            <span className="text-blue-600 text-sm font-semibold">Published</span>
          </div>
          <p className="text-2xl font-bold text-blue-900">{blogPosts.published.length}</p>
          <p className="text-blue-600 text-sm">Active Posts</p>
        </div>
        
        <div className="bg-green-50 rounded-xl p-4">
          <div className="flex items-center justify-between mb-2">
            <Eye className="w-6 h-6 text-green-600" />
            <span className="text-green-600 text-sm font-semibold">Total Views</span>
          </div>
          <p className="text-2xl font-bold text-green-900">
            {blogPosts.published.reduce((sum, post) => sum + post.views, 0).toLocaleString()}
          </p>
          <p className="text-green-600 text-sm">This Month</p>
        </div>
        
        <div className="bg-purple-50 rounded-xl p-4">
          <div className="flex items-center justify-between mb-2">
            <Edit3 className="w-6 h-6 text-purple-600" />
            <span className="text-purple-600 text-sm font-semibold">In Progress</span>
          </div>
          <p className="text-2xl font-bold text-purple-900">{blogPosts.drafts.length}</p>
          <p className="text-purple-600 text-sm">Draft Posts</p>
        </div>
        
        <div className="bg-orange-50 rounded-xl p-4">
          <div className="flex items-center justify-between mb-2">
            <Calendar className="w-6 h-6 text-orange-600" />
            <span className="text-orange-600 text-sm font-semibold">Scheduled</span>
          </div>
          <p className="text-2xl font-bold text-orange-900">{blogPosts.planned.length}</p>
          <p className="text-orange-600 text-sm">Upcoming</p>
        </div>
      </div>

      {/* Blog Posts List */}
      <div className="space-y-4 mb-8">
        {filteredPosts.map((post) => (
          <motion.div
            key={post.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h3 className="text-lg font-semibold text-gray-900">{post.title}</h3>
                  <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                    post.status === 'Published' ? 'bg-green-100 text-green-800' :
                    post.status === 'Draft' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-blue-100 text-blue-800'
                  }`}>
                    {post.status}
                  </span>
                  <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                    post.localSEO === 'High' ? 'bg-red-100 text-red-800' :
                    post.localSEO === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-green-100 text-green-800'
                  }`}>
                    {post.localSEO} SEO
                  </span>
                </div>
                
                <p className="text-gray-600 mb-3">{post.excerpt}</p>
                
                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                  <div className="flex items-center">
                    <MapPin className="w-4 h-4 mr-1" />
                    {post.location}
                  </div>
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-1" />
                    {post.publishDate || post.lastEdited || post.plannedDate}
                  </div>
                  {post.views && (
                    <div className="flex items-center">
                      <Eye className="w-4 h-4 mr-1" />
                      {post.views} views
                    </div>
                  )}
                  {post.progress && (
                    <div className="flex items-center">
                      <TrendingUp className="w-4 h-4 mr-1" />
                      {post.progress} complete
                    </div>
                  )}
                </div>
                
                <div className="mt-3">
                  <p className="text-xs text-gray-500 mb-1">Target Keywords:</p>
                  <div className="flex flex-wrap gap-1">
                    {(post.keywords || []).slice(0, 3).map((keyword, index) => (
                      <span key={index} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
                        {keyword}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="flex space-x-2 ml-4">
                <button className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                  <Edit3 className="w-4 h-4" />
                </button>
                {post.status === 'Published' && (
                  <button className="p-2 text-gray-600 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors">
                    <Eye className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
            
            {post.contentOutline && (
              <div className="bg-gray-50 rounded-lg p-4 mt-4">
                <h4 className="font-semibold text-gray-900 mb-2">Content Outline:</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  {post.contentOutline.map((item, index) => (
                    <li key={index} className="flex items-center">
                      <span className="w-4 h-4 bg-blue-100 text-blue-800 rounded-full text-xs flex items-center justify-center mr-2">
                        {index + 1}
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </motion.div>
        ))}
      </div>

      {/* Content Ideas Section */}
      <div className="border-t pt-8">
        <h3 className="text-xl font-bold text-gray-900 mb-6">Content Ideas by Location</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {contentIdeas.map((locationIdeas, index) => (
            <div key={index} className="bg-gray-50 rounded-xl p-6">
              <div className="flex items-center mb-4">
                <MapPin className="w-5 h-5 text-blue-600 mr-2" />
                <h4 className="font-semibold text-gray-900">{locationIdeas.location}</h4>
              </div>
              <ul className="space-y-2">
                {locationIdeas.ideas.map((idea, ideaIndex) => (
                  <li key={ideaIndex} className="text-sm text-gray-700 hover:text-blue-600 cursor-pointer transition-colors">
                    • {idea}
                  </li>
                ))}
              </ul>
              <button className="mt-4 w-full text-sm text-blue-600 hover:text-blue-800 font-medium">
                + Add New Idea
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}