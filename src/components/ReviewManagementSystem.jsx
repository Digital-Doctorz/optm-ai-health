import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Star, 
  MessageCircle, 
  Send, 
  CheckCircle, 
  AlertCircle,
  Search,
  Flag
} from 'lucide-react';

export default function ReviewManagementSystem() {
  const [activeTab, setActiveTab] = useState('pending');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('all');

  const reviewsData = {
    pending: [
      {
        id: 1,
        patient: "Rajesh Kumar",
        location: "Delhi",
        rating: 5,
        date: "2024-01-15",
        review: "Dr. Ganguly's AI diagnosis revealed exactly what was causing my chronic back pain after 2 years of unsuccessful treatments elsewhere. The natural therapy at OPTM Delhi eliminated my pain completely within 3 months. Outstanding clinic!",
        platform: "Google",
        needsResponse: true
      },
      {
        id: 2,
        patient: "Ananya Chatterjee",
        location: "Kolkata", 
        rating: 5,
        date: "2024-01-14",
        review: "Best pain management clinic in Kolkata! The biomarker testing at Gariahat revealed exactly what was causing my chronic joint pain. Dr. Ganguly's natural treatment eliminated my arthritis pain completely within 4 months.",
        platform: "Google",
        needsResponse: true
      },
      {
        id: 3,
        patient: "Jaspreet Singh",
        location: "Panchkula",
        rating: 4,
        date: "2024-01-13", 
        review: "Good experience at OPTM Panchkula. The AI diagnosis was impressive and treatment is showing results. Would recommend to others with chronic pain issues.",
        platform: "Google",
        needsResponse: true
      }
    ],
    responded: [
      {
        id: 4,
        patient: "Priya Sharma",
        location: "Delhi",
        rating: 5,
        date: "2024-01-12",
        review: "Best pain management clinic in Delhi! The biomarker testing showed muscle degeneration I didn't know I had. Their personalized natural treatment plan has given me my life back. No surgery needed!",
        platform: "Google",
        response: "Dear Priya, Thank you for sharing your wonderful experience! We're thrilled that our AI-powered biomarker testing helped identify the root cause of your pain and that our natural treatment approach has been so effective. Your success story inspires us to continue providing the best possible care. - Team OPTM Healthcare",
        responseDate: "2024-01-12",
        needsResponse: false
      }
    ],
    flagged: [
      {
        id: 5,
        patient: "Anonymous User",
        location: "Delhi",
        rating: 2,
        date: "2024-01-10",
        review: "Treatment was expensive and didn't see immediate results. Staff was professional but expected faster pain relief.",
        platform: "Google", 
        needsResponse: true,
        flagReason: "Complaint about treatment effectiveness"
      }
    ]
  };

  const [reviews, setReviews] = useState(reviewsData);
  const [responseText, setResponseText] = useState('');
  const [respondingTo, setRespondingTo] = useState(null);

  const responseTemplates = {
    positive: [
      "Dear [Name], Thank you for sharing your wonderful experience! We're thrilled that our AI-powered treatment approach has been so effective for you. Your success story inspires us to continue providing the best possible natural pain management care. - Team OPTM Healthcare",
      "Dear [Name], We're so grateful for your kind words! It's incredibly rewarding to hear that our biomarker testing and natural therapies have helped you achieve lasting pain relief. Thank you for trusting us with your care. - Dr. Apurba Ganguly & Team OPTM",
      "Dear [Name], Thank you for taking the time to share your positive experience! We're delighted that our personalized treatment approach has made such a difference in your life. We look forward to supporting your continued wellness journey. - Team OPTM Healthcare"
    ],
    constructive: [
      "Dear [Name], Thank you for your feedback. We understand that everyone's healing journey is unique, and we appreciate your patience with the natural treatment process. Our team would be happy to discuss your progress and adjust your treatment plan as needed. Please contact us directly so we can address your concerns. - Team OPTM Healthcare",
      "Dear [Name], We appreciate you taking the time to share your experience. Natural healing takes time, and we understand your concern about the pace of results. Every patient responds differently, and we're committed to working with you to optimize your treatment. Please reach out to discuss your progress. - Dr. Apurba Ganguly & Team OPTM"
    ]
  };

  const handleSendResponse = (reviewId) => {
    // Update the review with response
    setReviews(prevReviews => {
      const newReviews = { ...prevReviews };

      // Find and move review from pending to responded
      const reviewIndex = newReviews.pending.findIndex(r => r.id === reviewId);
      if (reviewIndex !== -1) {
        const review = { ...newReviews.pending[reviewIndex] };
        review.response = responseText;
        review.responseDate = new Date().toISOString().split('T')[0];
        review.needsResponse = false;

        newReviews.responded.push(review);
        newReviews.pending.splice(reviewIndex, 1);
      }

      return newReviews;
    });

    setResponseText('');
    setRespondingTo(null);
  };

  const applyTemplate = (template, patientName) => {
    const personalizedTemplate = template.replace('[Name]', patientName || 'Valued Patient');
    setResponseText(personalizedTemplate);
  };

  const filteredReviews = reviews[activeTab].filter(review => {
    const matchesSearch = review.patient.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         review.review.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLocation = selectedLocation === 'all' || review.location === selectedLocation;
    return matchesSearch && matchesLocation;
  });

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold text-gray-900">Review Management System</h2>
        <div className="flex items-center text-green-600">
          <MessageCircle className="w-5 h-5 mr-2" />
          <span className="font-semibold">Multi-Platform Reviews</span>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="flex-1 relative">
          <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search reviews..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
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
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 bg-gray-100 rounded-xl p-1 mb-8">
        {[
          { id: 'pending', label: 'Pending Response', count: reviews.pending.length },
          { id: 'responded', label: 'Responded', count: reviews.responded.length },
          { id: 'flagged', label: 'Flagged', count: reviews.flagged.length }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 px-4 py-3 rounded-lg font-medium transition-all duration-200 ${
              activeTab === tab.id
                ? 'bg-white text-blue-700 shadow-md'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            {tab.label} ({tab.count})
          </button>
        ))}
      </div>

      {/* Reviews List */}
      <div className="space-y-4">
        {filteredReviews.map((review) => (
          <motion.div
            key={review.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-green-500 rounded-full flex items-center justify-center text-white font-bold">
                  {review.patient.split(' ').map(n => n[0]).join('').slice(0, 2)}
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">{review.patient}</h4>
                  <div className="flex items-center space-x-2 text-sm text-gray-500">
                    <span>{review.location}</span>
                    <span>•</span>
                    <span>{review.date}</span>
                    <span>•</span>
                    <span>{review.platform}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`w-4 h-4 ${i < review.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} 
                    />
                  ))}
                </div>
                {review.needsResponse && (
                  <span className="bg-red-100 text-red-800 px-2 py-1 rounded-full text-xs font-semibold">
                    Needs Response
                  </span>
                )}
                {review.flagReason && (
                  <Flag className="w-4 h-4 text-red-500" />
                )}
              </div>
            </div>

            <blockquote className="text-gray-700 mb-4 leading-relaxed">
              "{review.review}"
            </blockquote>

            {review.response && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                <div className="flex items-center mb-2">
                  <CheckCircle className="w-4 h-4 text-blue-600 mr-2" />
                  <span className="text-sm font-semibold text-blue-800">Your Response ({review.responseDate})</span>
                </div>
                <p className="text-blue-700 text-sm leading-relaxed">{review.response}</p>
              </div>
            )}

            {review.flagReason && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
                <div className="flex items-center mb-2">
                  <AlertCircle className="w-4 h-4 text-red-600 mr-2" />
                  <span className="text-sm font-semibold text-red-800">Flagged: {review.flagReason}</span>
                </div>
              </div>
            )}

            {review.needsResponse && (
              <div className="border-t pt-4">
                {respondingTo === review.id ? (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mb-4">
                      <h5 className="text-sm font-semibold text-gray-700 col-span-full mb-2">Response Templates:</h5>
                      {(review.rating >= 4 ? responseTemplates.positive : responseTemplates.constructive).map((template, index) => (
                        <button
                          key={index}
                          onClick={() => applyTemplate(template, review.patient)}
                          className="text-left p-2 bg-gray-50 hover:bg-gray-100 rounded-lg text-xs text-gray-600 transition-colors"
                        >
                          {template.substring(0, 100)}...
                        </button>
                      ))}
                    </div>
                    
                    <textarea
                      className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                      rows={4}
                      placeholder="Write your response..."
                      value={responseText}
                      onChange={(e) => setResponseText(e.target.value)}
                    />
                    
                    <div className="flex justify-end space-x-3">
                      <button
                        onClick={() => {
                          setRespondingTo(null);
                          setResponseText('');
                        }}
                        className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={() => handleSendResponse(review.id)}
                        disabled={!responseText.trim()}
                        className="flex items-center px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      >
                        <Send className="w-4 h-4 mr-2" />
                        Send Response
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex space-x-3">
                    <button
                      onClick={() => setRespondingTo(review.id)}
                      className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 mr-2" />
                      Respond
                    </button>
                    {review.flagReason && (
                      <button className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Resolve
                      </button>
                    )}
                  </div>
                )}
              </div>
            )}
          </motion.div>
        ))}
      </div>

      {filteredReviews.length === 0 && (
        <div className="text-center py-12">
          <MessageCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-500">No reviews found matching your criteria.</p>
        </div>
      )}
    </div>
  );
}