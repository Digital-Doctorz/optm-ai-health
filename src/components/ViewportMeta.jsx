import { useEffect } from 'react';

/**
 * Ensures proper viewport configuration for responsive design
 */
export default function ViewportMeta() {
  useEffect(() => {
    // Ensure viewport meta tag exists
    let viewport = document.querySelector('meta[name="viewport"]');
    if (!viewport) {
      viewport = document.createElement('meta');
      viewport.name = 'viewport';
      viewport.content = 'width=device-width, initial-scale=1, maximum-scale=5';
      document.head.appendChild(viewport);
    } else {
      viewport.content = 'width=device-width, initial-scale=1, maximum-scale=5';
    }

    // Add theme-color for mobile browsers
    let themeColor = document.querySelector('meta[name="theme-color"]');
    if (!themeColor) {
      themeColor = document.createElement('meta');
      themeColor.name = 'theme-color';
      themeColor.content = '#16a34a';
      document.head.appendChild(themeColor);
    }

    // Add mobile web app capable
    let mobileWebAppCapable = document.querySelector('meta[name="mobile-web-app-capable"]');
    if (!mobileWebAppCapable) {
      mobileWebAppCapable = document.createElement('meta');
      mobileWebAppCapable.name = 'mobile-web-app-capable';
      mobileWebAppCapable.content = 'yes';
      document.head.appendChild(mobileWebAppCapable);
    }

    // Add apple mobile web app capable
    let appleMobileWebAppCapable = document.querySelector('meta[name="apple-mobile-web-app-capable"]');
    if (!appleMobileWebAppCapable) {
      appleMobileWebAppCapable = document.createElement('meta');
      appleMobileWebAppCapable.name = 'apple-mobile-web-app-capable';
      appleMobileWebAppCapable.content = 'yes';
      document.head.appendChild(appleMobileWebAppCapable);
    }

    // Add format detection
    let formatDetection = document.querySelector('meta[name="format-detection"]');
    if (!formatDetection) {
      formatDetection = document.createElement('meta');
      formatDetection.name = 'format-detection';
      formatDetection.content = 'telephone=no';
      document.head.appendChild(formatDetection);
    }
  }, []);

  return null;
}