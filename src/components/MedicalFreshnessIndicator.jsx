import React, { useEffect, useState } from 'react';
import { Calendar, RefreshCw, AlertTriangle } from 'lucide-react';

/**
 * Medical Freshness Indicator
 * 90-day review cycle compliance for YMYL content
 */
export default function MedicalFreshnessIndicator({ 
  lastReviewDate,
  nextReviewDate,
  contentType = "medical"
}) {
  const [freshnessStatus, setFreshnessStatus] = useState('current');

  function parseDate(d) {
    const dt = d ? new Date(d) : new Date();
    return isNaN(dt.getTime()) ? new Date() : dt;
  }

  useEffect(() => {
    const lastReview = parseDate(lastReviewDate);
    const nextReview = parseDate(nextReviewDate);
    const today = new Date();
    
    const daysSinceReview = Math.floor((today - lastReview) / (1000 * 60 * 60 * 24));
    const daysUntilReview = Math.floor((nextReview - today) / (1000 * 60 * 60 * 24));

    // Determine freshness status
    if (daysSinceReview <= 30) {
      setFreshnessStatus('recent');
    } else if (daysSinceReview <= 90) {
      setFreshnessStatus('current');
    } else if (daysSinceReview <= 120) {
      setFreshnessStatus('review-soon');
    } else {
      setFreshnessStatus('stale');
    }

    // Add meta tags for search engines
    const addMetaTag = (name, content) => {
      let meta = document.querySelector(`meta[name="${name}"]`);
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute('name', name);
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', content);
    };

    addMetaTag('medical-review-date', lastReviewDate);
    addMetaTag('medical-next-review', nextReviewDate);
    addMetaTag('content-lifecycle', contentType);
    addMetaTag('last-modified', lastReviewDate);
  }, [lastReviewDate, nextReviewDate]);

  const statusConfig = {
    'recent': {
      icon: Calendar,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200',
      label: 'Recently Updated'
    },
    'current': {
      icon: Calendar,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
      label: 'Current'
    },
    'review-soon': {
      icon: RefreshCw,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50',
      borderColor: 'border-yellow-200',
      label: 'Review Scheduled'
    },
    'stale': {
      icon: AlertTriangle,
      color: 'text-red-600',
      bgColor: 'bg-red-50',
      borderColor: 'border-red-200',
      label: 'Update Pending'
    }
  };

  const config = statusConfig[freshnessStatus];
  const Icon = config.icon;

  if (freshnessStatus !== 'stale') {
    return null;
  }

  return (
    <div className={`${config.bgColor} border ${config.borderColor} rounded-lg p-4 mb-6`}>
      <div className="flex items-start gap-3">
        <Icon className={`w-5 h-5 ${config.color} mt-0.5 flex-shrink-0`} />
        <div className="flex-1">
          <p className={`font-semibold ${config.color} mb-1`}>
            Content Update Pending
          </p>
          <p className="text-sm text-gray-700">
            This page is scheduled for medical review to ensure accuracy. Last verified:{' '}
            <strong>{new Date(lastReviewDate).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}</strong>
          </p>
          <p className="text-xs text-gray-600 mt-1">
            Content follows 90-day evidence review cycle for medical accuracy
          </p>
        </div>
      </div>
    </div>
  );
}