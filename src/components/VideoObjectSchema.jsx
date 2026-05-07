import { useEffect } from 'react';

/**
 * VideoObject Schema Component
 * Structured data for medical procedure explanation videos
 */
export default function VideoObjectSchema({
  name,
  description,
  thumbnailUrl,
  uploadDate,
  duration,
  contentUrl,
  embedUrl,
  viewCount = 0,
  author = "Dr. Apurba Ganguly"
}) {
  useEffect(() => {
    if (!contentUrl && !embedUrl) return;

    const videoSchema = {
      "@context": "https://schema.org",
      "@type": "VideoObject",
      "name": name,
      "description": description,
      "thumbnailUrl": thumbnailUrl,
      "uploadDate": uploadDate,
      "duration": duration,
      "author": {
        "@type": "Physician",
        "name": author,
        "medicalSpecialty": "Pain Management"
      },
      "contentUrl": contentUrl,
      "embedUrl": embedUrl,
      "publisher": {
        "@type": "MedicalBusiness",
        "@id": "https://www.optmhealthcare.com/#organization",
        "name": "OPTM Healthcare"
      }
    };

    if (viewCount > 0) {
      videoSchema.interactionStatistic = {
        "@type": "InteractionCounter",
        "interactionType": { "@type": "WatchAction" },
        "userInteractionCount": viewCount
      };
    }

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.setAttribute('data-video-schema', 'true');
    script.textContent = JSON.stringify(videoSchema);
    document.head.appendChild(script);

    return () => {
      const existingScript = document.querySelector('script[data-video-schema]');
      if (existingScript) {
        existingScript.remove();
      }
    };
  }, [name, contentUrl]);

  return null;
}

/**
 * Example Usage:
 * 
 * <VideoObjectSchema
 *   name="How AI Biomarker Testing Detects Early Arthritis"
 *   description="Dr. Apurba Ganguly explains cytokine profiling for knee osteoarthritis diagnosis"
 *   thumbnailUrl="https://img.youtube.com/vi/VIDEO_ID/maxresdefault.jpg"
 *   uploadDate="2024-12-01"
 *   duration="PT3M45S"
 *   contentUrl="https://www.youtube.com/watch?v=VIDEO_ID"
 *   embedUrl="https://www.youtube.com/embed/VIDEO_ID"
 *   viewCount={1250}
 * />
 */