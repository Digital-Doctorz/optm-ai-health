import React from 'react';

export default function ExplainerVideo({ videoId, title, description, uploadDate, duration }) {
  // Schema for VideoObject
  const videoSchema = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    "name": title,
    "description": description,
    "thumbnailUrl": `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`,
    "uploadDate": uploadDate || new Date().toISOString(),
    "duration": duration || "PT5M", // Default ISO 8601 duration
    "embedUrl": `https://www.youtube.com/embed/${videoId}`
  };

  return (
    <div className="my-8 w-full max-w-4xl mx-auto">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(videoSchema) }} />
      <div className="relative pb-[56.25%] h-0 rounded-xl overflow-hidden shadow-2xl border-4 border-white">
        <iframe
          src={`https://www.youtube.com/embed/${videoId}`}
          title={title}
          className="absolute top-0 left-0 w-full h-full"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </div>
      <div className="mt-4 bg-gray-50 p-4 rounded-lg border border-gray-100">
        <h3 className="text-lg font-bold text-gray-900 flex items-center">
          <span className="bg-red-600 text-white text-xs px-2 py-1 rounded mr-2">VIDEO</span>
          {title}
        </h3>
        <p className="text-gray-600 text-sm mt-1">{description}</p>
      </div>
    </div>
  );
}