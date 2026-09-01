import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FileText, MapPin, Stethoscope, BookOpen, Building2, FlaskConical, Leaf } from 'lucide-react';

export default function SitemapPage() {
  const [blogPosts, setBlogPosts] = useState([]);

  useEffect(() => {
    document.title = "Sitemap | OPTM Healthcare - Easy Navigation";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", "Complete sitemap of OPTM Healthcare website. Find all our pages including clinic locations, treatments, services, blog articles, and patient resources across Delhi, Kolkata, and Panchkula.");
    }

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
        { url: "/about-us", text: "About Us" },
        { url: "/our-process", text: "Our Process" },
        { url: "/services", text: "Services" },
        { url: "/expertise", text: "Our Expertise" },
        { url: "/patient-stories", text: "Patient Success Stories" },
        { url: "/research", text: "Research & Innovation" },
        { url: "/treatments", text: "All Treatments" },
        { url: "/blog", text: "Blog" },
        { url: "/sitemap", text: "Sitemap" },
        { url: "/llms-txt", text: "AI Crawler Reference" },
        { url: "/contact-us", text: "Contact Us" },
        { url: "/terms-and-conditions", text: "Terms & Conditions" },
      ]
    },
    {
      icon: MapPin,
      title: "Clinic Locations",
      links: [
        { url: "/pain-management-delhi", text: "Delhi Clinic – South Extension" },
        { url: "/pain-management-kolkata", text: "Kolkata Clinic – Gariahat" },
        { url: "/pain-management-panchkula", text: "Panchkula Clinic – Sector 11" },
      ]
    },
    {
      icon: Stethoscope,
      title: "Conditions & Treatments",
      isCustom: true,
      render: () => (
        <ul className="space-y-3 text-sm text-gray-700 font-medium">
          <li>
            <Link to="/knee-osteoarthritis" className="text-gray-700 hover:text-green-700 transition-colors flex items-center gap-2 group">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 flex-shrink-0" />
              Knee Osteoarthritis (Full Guide)
            </Link>
          </li>
          <li>
            <Link to="/degenerative-disc-disease" className="text-gray-700 hover:text-green-700 transition-colors flex items-center gap-2 group">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 flex-shrink-0" />
              Degenerative Disc Disease
            </Link>
          </li>
          <li>
            <Link to="/cervical-spondylosis" className="text-gray-700 hover:text-green-700 transition-colors flex items-center gap-2 group">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 flex-shrink-0" />
              Cervical Spondylosis
            </Link>
          </li>
          <li>
            <Link to="/best-slipped-disc-treatment-delhi" className="text-gray-700 hover:text-green-700 transition-colors flex items-center gap-2 group">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 flex-shrink-0" />
              Slipped Disc Treatment
            </Link>
          </li>
          <li>
            <Link to="/chronic-back-pain-treatment-delhi" className="text-gray-700 hover:text-green-700 transition-colors flex items-center gap-2 group">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 flex-shrink-0" />
              Chronic Back Pain Care
            </Link>
          </li>
          <li>
            <Link to="/sciatica" className="text-gray-700 hover:text-green-700 transition-colors flex items-center gap-2 group">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 flex-shrink-0" />
              Sciatica Treatment
            </Link>
          </li>
          <li>
            <Link to="/delhi-osteoarthritis-clinic" className="text-gray-700 hover:text-green-700 transition-colors flex items-center gap-2 group">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 flex-shrink-0" />
              Osteoarthritis Clinic
            </Link>
          </li>
          <li>
            <Link to="/knee-joint-degeneration-therapy-delhi" className="text-gray-700 hover:text-green-700 transition-colors flex items-center gap-2 group">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 flex-shrink-0" />
              Knee Joint Degeneration
            </Link>
          </li>
          <li>
            <Link to="/frozen-shoulder-therapy-delhi" className="text-gray-700 hover:text-green-700 transition-colors flex items-center gap-2 group">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 flex-shrink-0" />
              Frozen Shoulder Therapy
            </Link>
          </li>
          <li>
            <Link to="/clinic-for-ankle-heel-spur-kolkata" className="text-gray-700 hover:text-green-700 transition-colors flex items-center gap-2 group">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 flex-shrink-0" />
              Ankle & Heel Spur
            </Link>
          </li>
          <li>
            <Link to="/fibrosis-massage-delhi" className="text-gray-700 hover:text-green-700 transition-colors flex items-center gap-2 group">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 flex-shrink-0" />
              Fibrosis Massage Clinic
            </Link>
          </li>
          <li>
            <Link to="/migraine-specialist-delhi" className="text-gray-700 hover:text-green-700 transition-colors flex items-center gap-2 group">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 flex-shrink-0" />
              Migraine Specialist
            </Link>
          </li>
          <li>
            <Link to="/pcos-natural-treatment-delhi" className="text-gray-700 hover:text-green-700 transition-colors flex items-center gap-2 group">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 flex-shrink-0" />
              PCOS Natural Treatment
            </Link>
          </li>
          <li>
            <Link to="/urinary-incontinence-clinic-delhi" className="text-gray-700 hover:text-green-700 transition-colors flex items-center gap-2 group">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 flex-shrink-0" />
              Urinary Incontinence
            </Link>
          </li>
          <li>
            <Link to="/varicose-vein-relief-delhi" className="text-gray-700 hover:text-green-700 transition-colors flex items-center gap-2 group">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 flex-shrink-0" />
              Varicose Vein Relief
            </Link>
          </li>
          <li>
            <Link to="/spine-pain-treatment" className="text-gray-700 hover:text-green-700 transition-colors flex items-center gap-2 group">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 flex-shrink-0" />
              Spine Pain Treatment
            </Link>
          </li>
          <li>
            <Link to="/fibrosis-therapy" className="text-gray-700 hover:text-green-700 transition-colors flex items-center gap-2 group">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 flex-shrink-0" />
              Fibrosis Therapy
            </Link>
          </li>
          <li>
            <Link to="/chronic-pain-treatment" className="text-gray-700 hover:text-green-700 transition-colors flex items-center gap-2 group">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 flex-shrink-0" />
              Chronic Pain Treatment
            </Link>
          </li>
          <li>
            <Link to="/natural-pain-relief" className="text-gray-700 hover:text-green-700 transition-colors flex items-center gap-2 group">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 flex-shrink-0" />
              Natural Pain Relief
            </Link>
          </li>
          <li>
            <Link to="/non-surgical-pain-management" className="text-gray-700 hover:text-green-700 transition-colors flex items-center gap-2 group">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 flex-shrink-0" />
              Non-Surgical Pain Management
            </Link>
          </li>
          <li>
            <Link to="/avoid-knee-surgery-protocol" className="text-gray-700 hover:text-green-700 transition-colors flex items-center gap-2 group">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 flex-shrink-0" />
              Avoid Knee Surgery Protocol
            </Link>
          </li>
        </ul>
      )
    },
    {
      icon: Leaf,
      title: "Knee Pain Hub & Cluster",
      links: [
        { url: "/knee-pain", text: "Knee Pain Hub (Overview)" },
        { url: "/non-surgical-knee-guide", text: "Ultimate Non-Surgical Knee Guide ★" },
        { url: "/knee-osteoarthritis", text: "Knee Osteoarthritis" },
        { url: "/knee-oa-natural-treatment", text: "OA Natural Treatment" },
        { url: "/cartilage-regeneration-knee", text: "Cartilage Regeneration" },
        { url: "/avoid-knee-replacement", text: "5 Alternatives to Knee Replacement" },
        { url: "/knee-pain-treatment-delhi", text: "Knee Pain Treatment Delhi" },
        { url: "/phytotherapy-knee-pain", text: "Phytotherapy for Knee Pain" },
        { url: "/knee-bursitis", text: "Knee Bursitis" },
        { url: "/knee-tendonitis", text: "Knee Tendonitis" },
        { url: "/knee-cartilage-damage", text: "Knee Cartilage Damage" },
        { url: "/non-surgical-treatments", text: "Non-Surgical Treatments" },
        { url: "/regenerative-medicine", text: "Regenerative Medicine" },
      ]
    },
    {
      icon: FlaskConical,
      title: "Our Science & Technology",
      links: [
        { url: "/bio-musculo-index", text: "Bio-Musculo Index" },
        { url: "/ai-powered-diagnosis", text: "AI-Powered Diagnosis" },
        { url: "/advanced-phytotherapy", text: "Advanced Phytotherapy" },
        { url: "/ai-powered-pain-management", text: "AI Pain Management" },
        { url: "/biomarker-diagnostics", text: "Biomarker Diagnostics" },
        { url: "/ai-pain-diagnosis-test", text: "AI Pain Diagnosis Test" },
        { url: "/plant-based-muscle-healing-study", text: "Plant-Based Muscle Healing Study" },
      ]
    },
    {
      icon: Stethoscope,
      title: "Location-Specific Care",
      links: [
        { url: "/delhi", text: "Delhi Hub" },
        { url: "/kolkata", text: "Kolkata Hub" },
        { url: "/panchkula", text: "Panchkula Hub" },
        { url: "/sciatica-treatment-delhi", text: "Sciatica Treatment Delhi" },
        { url: "/sciatica-treatment-kolkata", text: "Sciatica Treatment Kolkata" },
        { url: "/clinic-for-ankle-heel-spur-delhi", text: "Heel Spur Clinic Delhi" },
        { url: "/clinic-for-ankle-heel-spur-panchkula", text: "Heel Spur Clinic Panchkula" },
        { url: "/fibrosis-massage-safety", text: "Fibrosis Massage Safety" },
        { url: "/knee-cartilage-repair", text: "Knee Cartilage Repair" },
        { url: "/knee-oa-reversal", text: "Knee OA Reversal" },
      ]
    },
    {
      icon: BookOpen,
      title: "Compare OPTM",
      links: [
        { url: "/qi-spine-vs-optm", text: "OPTM vs Qi Spine" },
        { url: "/dpmc-vs-optm", text: "OPTM vs DPMC" },
        { url: "/jiva-ayurveda-vs-optm", text: "OPTM vs Jiva Ayurveda" },
      ]
    },
    {
      icon: BookOpen,
      title: "Blog & Resources",
      links: [
        { url: "/blog", text: "Blog Home" },
        ...blogPosts.slice(0, 20).map(post => ({
          url: `/blog/${post.slug}`,
          text: post.title
        }))
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-green-50/30 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-black text-gray-900 mb-4 tracking-tight uppercase">
            Complete <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-700 to-emerald-600">Site Directory</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto font-medium">
            Explore all treatments, resources, and clinic information available across our fully-equipped centers.
          </p>
        </div>

        {/* Sitemap Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {sitemapSections.map((section, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-md hover:shadow-xl border border-gray-100 p-6 transition-all duration-300 flex flex-col">
              <div className="flex items-center gap-3 mb-6 pb-3 border-b border-gray-100">
                <div className="w-10 h-10 bg-gradient-to-br from-green-600 to-emerald-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-md shadow-green-200">
                  <section.icon className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-lg font-bold text-gray-900 uppercase tracking-wide">{section.title}</h2>
              </div>
              <div className="flex-1">
                {section.isCustom ? (
                  section.render()
                ) : (
                  <ul className="space-y-2.5">
                    {section.links.map((link, linkIndex) => (
                      <li key={linkIndex}>
                        <Link
                          to={link.url}
                          className="text-gray-700 hover:text-green-700 transition-colors text-sm font-semibold flex items-center gap-2 group"
                        >
                          <span className="w-1.5 h-1.5 bg-green-500 rounded-full group-hover:w-3 transition-all flex-shrink-0"></span>
                          {link.text}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* XML Sitemap Link */}
        <div className="text-center p-8 bg-gray-900 text-white rounded-3xl shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/10 rounded-full blur-2xl"></div>
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl"></div>
          <h3 className="text-xl font-bold mb-2 uppercase tracking-wide">For Search Engine Optimization</h3>
          <p className="text-gray-400 text-sm mb-6 max-w-xl mx-auto font-medium">Access our raw XML sitemap optimized for search engine bots, AI crawlers, and rapid indexation.</p>
          <a
            href="/sitemap.xml"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-bold px-6 py-3 rounded-full hover:from-green-700 hover:to-emerald-700 transition-all shadow-lg hover:shadow-xl text-sm"
          >
            <FileText className="w-4 h-4" />
            View XML Sitemap
          </a>
        </div>

      </div>
    </div>
  );
}