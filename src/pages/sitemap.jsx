import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FileText, MapPin, Stethoscope, BookOpen, Building2 } from 'lucide-react';

export default function SitemapPage() {
  const [blogPosts, setBlogPosts] = useState([]);

  useEffect(() => {
    document.title = "Sitemap | OPTM Healthcare - Easy Navigation";
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", "Complete sitemap of OPTM Healthcare website. Find all our pages including clinic locations, treatments, services, blog articles, and patient resources across Delhi, Kolkata, and Mohali.");
    }

    // Fetch blog posts for sitemap
    const fetchBlogPosts = async () => {
      try {
        const { base44 } = await import('@/api/base44Client');
        const posts = await base44.entities.BlogPost.list('-publicationDate', 50);
        setBlogPosts(posts || []);
      } catch (error) {
        console.error('Error fetching blog posts:', error);
      }
    };

    fetchBlogPosts();
  }, []);

  const sitemapSections = [
    {
      icon: Building2,
      title: "Main Pages",
      links: [
        { url: "/", text: "Home" },
        { url: "/AboutUs", text: "About Us" },
        { url: "/OurProcess", text: "Our Process" },
        { url: "/Services", text: "Services" },
        { url: "/Expertise", text: "Our Expertise" },
        { url: "/PatientStories", text: "Success Stories" },
        { url: "/Research", text: "Research & Innovation" }
      ]
    },
    {
      icon: MapPin,
      title: "Clinic Locations",
      links: [
        { url: "/pain-management-delhi", text: "Delhi Clinic - South Extension" },
        { url: "/pain-management-kolkata", text: "Kolkata Clinic - Gariahat" },
        { url: "/pain-management-mohali", text: "Mohali Clinic - Aerocity" }
      ]
    },
    {
      icon: Stethoscope,
      title: "Conditions We Treat",
      links: [
        { url: "/KneeOsteoarthritis", text: "Knee Osteoarthritis" },
        { url: "/DegenerativeDiscDisease", text: "Degenerative Disc Disease" },
        { url: "/CervicalSpondylosis", text: "Cervical Spondylosis" },
        { url: "/Sciatica", text: "Sciatica" },
        { url: "/chronic-pain-treatment", text: "Chronic Pain Treatment" }
      ]
    },
    {
      icon: FileText,
      title: "Our Science & Technology",
      links: [
        { url: "/BioMusculoIndex", text: "Bio-Musculo Index" },
        { url: "/AIPoweredDiagnosis", text: "AI-Powered Diagnosis" },
        { url: "/AdvancedPhytotherapy", text: "Advanced Phytotherapy" },
        { url: "/ai-powered-pain-management", text: "AI Pain Management" },
        { url: "/natural-pain-relief", text: "Natural Pain Relief" },
        { url: "/non-surgical-pain-management", text: "Non-Surgical Treatment" },
        { url: "/biomarker-diagnostics", text: "Biomarker Diagnostics" }
      ]
    },
    {
      icon: MapPin,
      title: "Delhi - Specialized Treatments",
      links: [
        { url: "/delhi-osteoarthritis-clinic", text: "Osteoarthritis Clinic Delhi" },
        { url: "/best-slipped-disc-treatment-delhi", text: "Slipped Disc Treatment Delhi" },
        { url: "/knee-joint-degeneration-therapy-delhi", text: "Knee Degeneration Therapy Delhi" },
        { url: "/chronic-back-pain-treatment-delhi", text: "Back Pain Treatment Delhi" }
      ]
    },
    {
      icon: MapPin,
      title: "Kolkata - Specialized Treatments",
      links: [
        { url: "/kolkata-osteoarthritis-clinic", text: "Osteoarthritis Clinic Kolkata" },
        { url: "/best-slipped-disc-treatment-kolkata", text: "Slipped Disc Treatment Kolkata" },
        { url: "/knee-joint-degeneration-therapy-kolkata", text: "Knee Degeneration Therapy Kolkata" },
        { url: "/chronic-back-pain-treatment-kolkata", text: "Back Pain Treatment Kolkata" }
      ]
    },
    {
      icon: MapPin,
      title: "Mohali - Specialized Treatments",
      links: [
        { url: "/mohali-osteoarthritis-clinic", text: "Osteoarthritis Clinic Mohali" },
        { url: "/best-slipped-disc-treatment-mohali", text: "Slipped Disc Treatment Mohali" },
        { url: "/knee-joint-degeneration-therapy-mohali", text: "Knee Degeneration Therapy Mohali" },
        { url: "/chronic-back-pain-treatment-mohali", text: "Back Pain Treatment Mohali" }
      ]
    },
    {
      icon: BookOpen,
      title: "Blog & Resources",
      links: [
        { url: "/blog", text: "Blog Home" },
        ...blogPosts.slice(0, 10).map(post => ({
          url: `/blog-post?slug=${post.slug}`,
          text: post.title
        }))
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-green-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Complete <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-700 to-emerald-600">Site Navigation</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore all pages and resources available on OPTM Healthcare website. Find clinics, treatments, and information about our revolutionary AI-powered pain management.
          </p>
        </div>

        {/* Sitemap Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sitemapSections.map((section, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 border border-gray-100">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-r from-green-600 to-emerald-600 rounded-lg flex items-center justify-center">
                  <section.icon className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-xl font-bold text-gray-900">{section.title}</h2>
              </div>
              <ul className="space-y-2">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <Link
                      to={link.url}
                      className="text-gray-700 hover:text-green-700 transition-colors text-sm flex items-center gap-2 group"
                    >
                      <span className="w-1 h-1 bg-green-600 rounded-full group-hover:w-2 transition-all"></span>
                      {link.text}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* XML Sitemap Link */}
        <div className="mt-12 text-center p-6 bg-white rounded-2xl shadow-lg">
          <h3 className="text-lg font-bold text-gray-900 mb-2">For Search Engines</h3>
          <p className="text-gray-600 mb-4">Access our XML sitemap for search engine crawlers</p>
          <a
            href="/sitemap.xml"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-green-700 hover:text-green-800 font-semibold"
          >
            <FileText className="w-5 h-5" />
            View XML Sitemap
          </a>
        </div>
      </div>
    </div>
  );
}