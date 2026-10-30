import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * NavigationTracker — notifies the parent frame when the SPA's URL changes.
 *
 * The previous version also posted page-view events to the Base44 app-logs
 * API, which no longer exists (`404 App not found`) and fired on every
 * navigation. Only the iframe message is kept.
 */
export default function NavigationTracker() {
  const location = useLocation();

  useEffect(() => {
    if (typeof window === 'undefined' || window.parent === window) return;
    window.parent.postMessage(
      {
        type: 'app_changed_url',
        url: window.location.href,
      },
      '*'
    );
  }, [location]);

  return null;
}
