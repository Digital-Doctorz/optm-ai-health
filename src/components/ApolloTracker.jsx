import { useEffect } from 'react';

/**
 * Apollo Tracking Script
 * Adds Apollo.io website tracker for visitor tracking and analytics
 */
export default function ApolloTracker() {
  useEffect(() => {
    // Check if Apollo is already initialized to prevent duplicate loading
    if (window.trackingFunctions) {
      return;
    }

    function initApollo() {
      var n = Math.random().toString(36).substring(7);
      var o = document.createElement("script");
      o.src = "https://assets.apollo.io/micro/website-tracker/tracker.iife.js?nocache=" + n;
      o.async = true;
      o.defer = true;
      o.onload = function() {
        if (window.trackingFunctions) {
          window.trackingFunctions.onLoad({ appId: "68fdc9da5ffd5d001915ab6c" });
        }
      };
      document.head.appendChild(o);
    }

    initApollo();
  }, []);

  return null;
}