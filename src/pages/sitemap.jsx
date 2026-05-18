import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FileText, MapPin, Stethoscope, BookOpen, Building2, FlaskConical, HeartPulse, Brain, Activity, Leaf } from 'lucide-react';

export default function SitemapPage() {
  const [blogPosts, setBlogPosts] = useState([]);

  useEffect(() => {
    document.title = "Sitemap | OPTM Healthcare - Easy Navigation";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", "Complete sitemap of OPTM Healthcare website. Find all our pages including clinic locations, treatments, services, blog articles, and patient resources across Delhi, Kolkata, Panchkula, and Mohali.");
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
        { url: "/AboutUs", text: "About Us" },
        { url: "/OurProcess", text: "Our Process" },
        { url: "/Services", text: "Services" },
        { url: "/Expertise", text: "Our Expertise" },
        { url: "/PatientStories", text: "Success Stories" },
        { url: "/Research", text: "Research & Innovation" },
        { url: "/treatments", text: "All Treatments" },
        { url: "/sitemap", text: "Sitemap" },
      ]
    },
    {
      icon: MapPin,
      title: "Clinic Locations",
      links: [
        { url: "/pain-management-delhi", text: "Delhi Clinic – South Extension" },
        { url: "/pain-management-kolkata", text: "Kolkata Clinic – Gariahat" },
        { url: "/pain-management-panchkula", text: "Panchkula Clinic – Sector 11" },
        { url: "/pain-management-mohali", text: "Mohali Clinic – Aerocity" },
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
        { url: "/SpinePainTreatment", text: "Spine Pain Treatment" },
        { url: "/FibrosisTherapy", text: "Fibrosis Therapy" },
        { url: "/chronic-pain-treatment", text: "Chronic Pain Treatment" },
        { url: "/natural-pain-relief", text: "Natural Pain Relief" },
        { url: "/non-surgical-pain-management", text: "Non-Surgical Pain Management" },
        { url: "/avoid-knee-surgery-protocol", text: "Avoid Knee Surgery Protocol" },
        { url: "/SymptomChecker", text: "Symptom Checker" },
      ]
    },
    {
      icon: FlaskConical,
      title: "Our Science & Technology",
      links: [
        { url: "/BioMusculoIndex", text: "Bio-Musculo Index" },
        { url: "/AIPoweredDiagnosis", text: "AI-Powered Diagnosis" },
        { url: "/AdvancedPhytotherapy", text: "Advanced Phytotherapy" },
        { url: "/ai-powered-pain-management", text: "AI Pain Management" },
        { url: "/biomarker-diagnostics", text: "Biomarker Diagnostics" },
        { url: "/ai-pain-diagnosis-test", text: "AI Pain Diagnosis Test" },
        { url: "/SymptomChecker", text: "Symptom Checker" },
        { url: "/plant-based-muscle-healing-study", text: "Plant-Based Muscle Healing Study" },
      ]
    },
    {
      icon: MapPin,
      title: "Delhi – Specialized Treatments",
      links: [
        { url: "/delhi-osteoarthritis-clinic", text: "Osteoarthritis Clinic Delhi" },
        { url: "/best-slipped-disc-treatment-delhi", text: "Slipped Disc Treatment Delhi" },
        { url: "/knee-joint-degeneration-therapy-delhi", text: "Knee Degeneration Therapy Delhi" },
        { url: "/chronic-back-pain-treatment-delhi", text: "Back Pain Treatment Delhi" },
        { url: "/frozen-shoulder-therapy-delhi", text: "Frozen Shoulder Therapy Delhi" },
        { url: "/fibrosis-massage-delhi", text: "Fibrosis Massage Delhi" },
        { url: "/migraine-specialist-delhi", text: "Migraine Specialist Delhi" },
        { url: "/pcos-natural-treatment-delhi", text: "PCOS Natural Treatment Delhi" },
        { url: "/urinary-incontinence-clinic-delhi", text: "Urinary Incontinence Clinic Delhi" },
        { url: "/varicose-vein-relief-delhi", text: "Varicose Vein Relief Delhi" },
      ]
    },
    {
      icon: MapPin,
      title: "Kolkata – Specialized Treatments",
      links: [
        { url: "/kolkata-osteoarthritis-clinic", text: "Osteoarthritis Clinic Kolkata" },
        { url: "/best-slipped-disc-treatment-kolkata", text: "Slipped Disc Treatment Kolkata" },
        { url: "/knee-joint-degeneration-therapy-kolkata", text: "Knee Degeneration Therapy Kolkata" },
        { url: "/chronic-back-pain-treatment-kolkata", text: "Back Pain Treatment Kolkata" },
        { url: "/frozen-shoulder-therapy-kolkata", text: "Frozen Shoulder Therapy Kolkata" },
        { url: "/fibrosis-massage-kolkata", text: "Fibrosis Massage Kolkata" },
        { url: "/migraine-specialist-kolkata", text: "Migraine Specialist Kolkata" },
        { url: "/pcos-natural-treatment-kolkata", text: "PCOS Natural Treatment Kolkata" },
        { url: "/urinary-incontinence-clinic-kolkata", text: "Urinary Incontinence Clinic Kolkata" },
        { url: "/varicose-vein-relief-kolkata", text: "Varicose Vein Relief Kolkata" },
        { url: "/rheumatoid-arthritis-relief-kolkata", text: "Rheumatoid Arthritis Relief Kolkata" },
        { url: "/clinic-for-ankle-heel-spur-kolkata", text: "Ankle & Heel Spur Clinic Kolkata" },
      ]
    },
    {
      icon: MapPin,
      title: "Panchkula – Specialized Treatments",
      links: [
        { url: "/best-slipped-disc-treatment-panchkula", text: "Slipped Disc Treatment Panchkula" },
        { url: "/knee-joint-degeneration-therapy-panchkula", text: "Knee Degeneration Therapy Panchkula" },
        { url: "/chronic-back-pain-treatment-panchkula", text: "Back Pain Treatment Panchkula" },
        { url: "/frozen-shoulder-therapy-panchkula", text: "Frozen Shoulder Therapy Panchkula" },
        { url: "/sciatica-treatment-panchkula", text: "Sciatica Treatment Panchkula" },
        { url: "/rheumatoid-arthritis-relief-panchkula", text: "Rheumatoid Arthritis Relief Panchkula" },
      ]
    },
    {
      icon: MapPin,
      title: "Mohali – Specialized Treatments",
      links: [
        { url: "/mohali-osteoarthritis-clinic", text: "Osteoarthritis Clinic Mohali" },
        { url: "/best-slipped-disc-treatment-mohali", text: "Slipped Disc Treatment Mohali" },
        { url: "/knee-joint-degeneration-therapy-mohali", text: "Knee Degeneration Therapy Mohali" },
        { url: "/chronic-back-pain-treatment-mohali", text: "Back Pain Treatment Mohali" },
        { url: "/frozen-shoulder-therapy-mohali", text: "Frozen Shoulder Therapy Mohali" },
        { url: "/fibrosis-massage-mohali", text: "Fibrosis Massage Mohali" },
        { url: "/migraine-specialist-mohali", text: "Migraine Specialist Mohali" },
        { url: "/pcos-natural-treatment-mohali", text: "PCOS Natural Treatment Mohali" },
        { url: "/urinary-incontinence-clinic-mohali", text: "Urinary Incontinence Clinic Mohali" },
        { url: "/varicose-vein-relief-mohali", text: "Varicose Vein Relief Mohali" },
        { url: "/rheumatoid-arthritis-relief-mohali", text: "Rheumatoid Arthritis Relief Mohali" },
        { url: "/clinic-for-ankle-heel-spur-mohali", text: "Ankle & Heel Spur Clinic Mohali" },
        { url: "/adhesive-capsulitis-treatment-mohali", text: "Adhesive Capsulitis Treatment Mohali" },
        { url: "/best-sports-injury-treatment-mohali", text: "Sports Injury Treatment Mohali" },
        { url: "/natural-gout-treatment-mohali", text: "Natural Gout Treatment Mohali" },
        { url: "/neck-spondylosis-doctor-mohali", text: "Neck Spondylosis Doctor Mohali" },
        { url: "/holistic-spinal-degeneration-care-mohali", text: "Holistic Spinal Degeneration Care Mohali" },
        { url: "/joints-health-clinic-mohali", text: "Joints Health Clinic Mohali" },
        { url: "/failed-back-surgery-syndrome-expert-mohali", text: "Failed Back Surgery Syndrome Mohali" },
        { url: "/pelvic-floor-clinic-mohali", text: "Pelvic Floor Clinic Mohali" },
        { url: "/psychosomatic-pain-therapist-mohali", text: "Psychosomatic Pain Therapist Mohali" },
      ]
    },
    {
      icon: Activity,
      title: "Fibrosis & Speciality Clinics",
      links: [
        { url: "/fibrosis-massage-safety", text: "Fibrosis Massage Safety" },
      ]
    },
    {
    icon: Stethoscope,
    title: "Knee Pain Silo",
    links: [
      { url: "/knee-pain", text: "Knee Pain Hub" },
      { url: "/non-surgical-knee-guide", text: "Ultimate Non-Surgical Knee Guide (Pillar)" },
      { url: "/knee-osteoarthritis", text: "Knee Osteoarthritis" },
      { url: "/knee-bursitis", text: "Knee Bursitis" },
      { url: "/knee-tendonitis", text: "Knee Tendonitis" },
      { url: "/knee-cartilage-damage", text: "Knee Cartilage Damage" },
      { url: "/non-surgical-treatments", text: "Non-Surgical Treatments" },
      { url: "/regenerative-medicine", text: "Regenerative Medicine" },
      { url: "/patient-stories", text: "Patient Stories" },
    ]
    },
    {
    icon: Leaf,
    title: "Knee Content Hub Cluster",
    links: [
      { url: "/knee-oa-natural-treatment", text: "Can Knee OA Be Reversed Naturally?" },
      { url: "/cartilage-regeneration-knee", text: "How to Regenerate Knee Cartilage" },
      { url: "/avoid-knee-replacement", text: "5 Alternatives to Knee Replacement" },
      { url: "/knee-pain-treatment-delhi", text: "Knee Pain Treatment Delhi" },
      { url: "/phytotherapy-knee-pain", text: "Phytotherapy for Knee Pain" },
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
                      <span className="w-1 h-1 bg-green-600 rounded-full group-hover:w-2 transition-all flex-shrink-0"></span>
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