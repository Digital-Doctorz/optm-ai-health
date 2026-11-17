/**
 * KEYWORDS — Centralized keyword reference for OPTM Healthcare.
 *
 * Single source of truth for all SEO keyword data. Importable from Node
 * (prerender.js) and React components. Always reference this file when
 * writing new content, blog posts, meta tags, image alt text, or sub-URLs.
 *
 * Usage:
 *   import { getKeywordsForPath, SHORT_TAIL_KEYWORDS } from '../seo/keywords';
 *
 * Rules:
 *   - Never keyword-stuff. Use 3–5 primary keywords per page naturally.
 *   - Distribute related secondary keywords across headings, body, alt text.
 *   - Primary keywords belong in H1, title tag, and first paragraph.
 *   - Secondary keywords belong in H2/H3, image alt, body content.
 */

export const SHORT_TAIL_KEYWORDS = [
  { keyword: 'Pain Management', slug: 'pain-management', blogIdea: 'Modern Pain Management Techniques for Better Living', primaryPages: ['/non-surgical-pain-management', '/pain-management'] },
  { keyword: 'Chronic Pain', slug: 'chronic-pain', blogIdea: 'Hidden Dangers of Ignoring Chronic Pain', primaryPages: ['/chronic-pain-treatment', '/chronic-back-pain-treatment'] },
  { keyword: 'Knee Pain', slug: 'knee-pain', blogIdea: 'Top Causes of Knee Pain in Adults', primaryPages: ['/knee-pain', '/knee-osteoarthritis', '/knee-oa-natural-treatment'] },
  { keyword: 'Back Pain', slug: 'back-pain', blogIdea: 'Daily Habits That Trigger Back Pain', primaryPages: ['/chronic-back-pain-treatment', '/spine-pain-treatment'] },
  { keyword: 'Joint Pain', slug: 'joint-pain', blogIdea: 'Natural Ways to Reduce Joint Pain', primaryPages: ['/regenerative-medicine'] },
  { keyword: 'Arthritis', slug: 'arthritis', blogIdea: 'Early Symptoms of Arthritis You Should Never Ignore', primaryPages: ['/knee-osteoarthritis', '/knee-oa-reversal'] },
  { keyword: 'Sciatica', slug: 'sciatica', blogIdea: 'Understanding Sciatica and Its Warning Signs', primaryPages: ['/sciatica'] },
  { keyword: 'Neck Pain', slug: 'neck-pain', blogIdea: 'Why Neck Pain Is Increasing Among Young Professionals', primaryPages: ['/cervical-spondylosis'] },
  { keyword: 'Physiotherapy', slug: 'physiotherapy', blogIdea: 'Benefits of Physiotherapy for Long-Term Recovery', primaryPages: ['/services', '/spine-pain-treatment', '/non-surgical-pain-management'] },
  { keyword: 'Spine Care', slug: 'spine-care', blogIdea: 'Essential Spine Care Tips for Office Workers', primaryPages: ['/spine-pain-treatment'] },
  { keyword: 'Mobility', slug: 'mobility', blogIdea: 'How to Improve Mobility After 50', primaryPages: ['/bio-musculo-index', '/regenerative-medicine', '/non-surgical-knee-guide'] },
  { keyword: 'Wellness', slug: 'wellness', blogIdea: 'Why Wellness Matters in Modern Healthcare', primaryPages: ['/', '/about-us', '/blog'] },
  { keyword: 'Rehabilitation', slug: 'rehabilitation', blogIdea: 'The Importance of Rehabilitation in Pain Recovery', primaryPages: ['/services', '/non-surgical-pain-management', '/regenerative-medicine'] },
  { keyword: 'Healthcare', slug: 'healthcare', blogIdea: 'Future Trends in Smart Healthcare Solutions', primaryPages: ['/', '/about-us', '/ai-powered-pain-management'] },
  { keyword: 'Inflammation', slug: 'inflammation', blogIdea: 'How Inflammation Impacts Your Entire Body', primaryPages: ['/natural-pain-relief', '/biomarker-diagnostics'] },
  { keyword: 'Regenerative Therapy', slug: 'regenerative-therapy', blogIdea: 'Understanding Regenerative Therapy for Pain Relief', primaryPages: ['/regenerative-medicine', '/cartilage-regeneration-knee', '/knee-cartilage-repair'] },
  { keyword: 'AI Diagnostics', slug: 'ai-diagnostics', blogIdea: 'How AI Diagnostics Are Transforming Healthcare', primaryPages: ['/ai-powered-pain-management', '/ai-pain-diagnosis-test', '/biomarker-diagnostics'] },
  { keyword: 'Muscle Pain', slug: 'muscle-pain', blogIdea: 'Difference Between Muscle Pain and Joint Pain', primaryPages: ['/plant-based-muscle-healing-study', '/bio-musculo-index', '/regenerative-medicine'] },
  { keyword: 'Osteoarthritis', slug: 'osteoarthritis', blogIdea: 'Early Prevention Tips for Osteoarthritis', primaryPages: ['/knee-osteoarthritis', '/knee-oa-natural-treatment', '/knee-oa-reversal'] },
  { keyword: 'Osteoarthritis Natural Treatment', slug: 'osteoarthritis-natural-treatment', blogIdea: 'Osteoarthritis Natural Treatment Near Me: A Kolkata Guide to Non-Surgical Joint Care', primaryPages: ['/knee-oa-natural-treatment', '/kolkata-osteoarthritis-clinic', '/kolkata'] },
  { keyword: 'Cervical Pain', slug: 'cervical-pain', blogIdea: 'Best Lifestyle Changes for Cervical Pain Relief', primaryPages: ['/cervical-spondylosis'] },
  { keyword: 'Fitness Recovery', slug: 'fitness-recovery', blogIdea: 'Why Recovery Is Essential After Exercise', primaryPages: ['/regenerative-medicine', '/bio-musculo-index'] },
  { keyword: 'Bone Health', slug: 'bone-health', blogIdea: 'Daily Habits for Stronger Bone Health', primaryPages: ['/non-surgical-knee-guide', '/knee-cartilage-damage', '/regenerative-medicine'] },
  { keyword: 'Stress Management', slug: 'stress-management', blogIdea: 'Connection Between Stress and Physical Pain', primaryPages: ['/chronic-pain-treatment', '/natural-pain-relief'] },
  { keyword: 'Mental Wellness', slug: 'mental-wellness', blogIdea: 'Mental Wellness and Chronic Pain Connection', primaryPages: ['/chronic-pain-treatment', '/blog'] },
  { keyword: 'Pain Therapy', slug: 'pain-therapy', blogIdea: 'Non-Surgical Pain Therapy Options Explained', primaryPages: ['/non-surgical-pain-management', '/non-surgical-treatments', '/services'] },
  { keyword: 'Nerve Pain', slug: 'nerve-pain', blogIdea: 'Common Causes of Nerve Pain', primaryPages: ['/sciatica', '/sciatica-treatment-delhi', '/sciatica-treatment-kolkata', '/sciatica-treatment-panchkula'] },
  { keyword: 'Sports Injury', slug: 'sports-injury', blogIdea: 'Fast Recovery Tips for Sports Injuries', primaryPages: ['/regenerative-medicine', '/knee-pain', '/services'] },
  { keyword: 'Orthopedic Care', slug: 'orthopedic-care', blogIdea: 'Importance of Early Orthopedic Consultation', primaryPages: ['/knee-pain', '/non-surgical-knee-guide', '/spine-pain-treatment'] },
  { keyword: 'Healthy Aging', slug: 'healthy-aging', blogIdea: 'Healthy Aging Tips for Better Mobility', primaryPages: ['/bio-musculo-index', '/regenerative-medicine', '/non-surgical-knee-guide'] },
  { keyword: 'Lifestyle Disorders', slug: 'lifestyle-disorders', blogIdea: 'How Lifestyle Disorders Affect Joint Health', primaryPages: ['/chronic-pain-treatment', '/natural-pain-relief', '/blog'] },
  { keyword: 'Pain Clinic Kolkata', slug: 'pain-clinic-kolkata', blogIdea: 'Why Kolkata Patients Are Choosing Non-Surgical Pain Clinics', primaryPages: ['/kolkata', '/pain-management-kolkata', '/kolkata-osteoarthritis-clinic'] },
  { keyword: 'Back Pain Treatment Kolkata', slug: 'back-pain-treatment-kolkata', blogIdea: 'Advanced Back Pain Treatment Options in Kolkata', primaryPages: ['/chronic-back-pain-treatment-kolkata', '/kolkata', '/best-slipped-disc-treatment-kolkata'] },
  { keyword: 'Knee Pain Specialist Kolkata', slug: 'knee-pain-specialist-kolkata', blogIdea: 'Finding the Best Knee Pain Specialist in Kolkata Without Surgery', primaryPages: ['/kolkata', '/knee-joint-degeneration-therapy-kolkata', '/kolkata-osteoarthritis-clinic'] },
  { keyword: 'Neck Pain Doctor Kolkata', slug: 'neck-pain-doctor-kolkata', blogIdea: 'Best Neck Pain Treatment in Kolkata — Non-Surgical Options', primaryPages: ['/kolkata', '/cervical-spondylosis', '/pain-management-kolkata'] },
  { keyword: 'Slipped Disc Treatment Kolkata', slug: 'slipped-disc-treatment-kolkata', blogIdea: 'How to Treat Slipped Disc in Kolkata Without Surgery', primaryPages: ['/best-slipped-disc-treatment-kolkata', '/kolkata', '/chronic-back-pain-treatment-kolkata'] },
  { keyword: 'Knee Pain Treatment', slug: 'knee-pain-treatment', blogIdea: 'Top Knee Pain Treatments Reviewed', primaryPages: ['/knee-pain-treatment', '/knee-pain'] },
  { keyword: 'Knee Pain Surgery', slug: 'knee-pain-surgery', blogIdea: 'Knee Pain Surgery Options', primaryPages: [] },
  { keyword: 'Avoid Knee Surgery', slug: 'avoid-knee-surgery', blogIdea: 'How to Avoid Knee Surgery', primaryPages: ['/avoid-knee-surgery-protocol'] },
  { keyword: 'Orthopedic Doctors Near Me', slug: 'orthopedic-doctors-near-me', blogIdea: 'Find Orthopedic Doctors Near You', primaryPages: [] },
];

export const LONG_TAIL_KEYWORDS = [
  { keyword: 'Best non-surgical pain treatment in India', blogIdea: 'Why Non-Surgical Pain Treatment Is Growing in India', primaryPages: ['/', '/non-surgical-pain-management', '/non-surgical-treatments'] },
  { keyword: 'How chronic pain affects mental health', blogIdea: 'Emotional Effects of Long-Term Pain Explained', primaryPages: ['/chronic-pain-treatment', '/blog'] },
  { keyword: 'AI-based pain diagnosis solutions', blogIdea: 'Benefits of AI-Based Diagnostics in Modern Healthcare', primaryPages: ['/ai-powered-pain-management', '/ai-pain-diagnosis-test', '/biomarker-diagnostics'] },
  { keyword: 'Natural treatment for knee pain', blogIdea: 'Natural Remedies That Help Knee Pain Relief', primaryPages: ['/knee-pain', '/knee-oa-natural-treatment', '/natural-pain-relief'] },
  { keyword: 'How to reduce inflammation naturally', blogIdea: 'Foods and Habits That Reduce Inflammation', primaryPages: ['/natural-pain-relief', '/biomarker-diagnostics'] },
  { keyword: 'Best therapy for lower back pain', blogIdea: 'Effective Therapies for Chronic Lower Back Pain', primaryPages: ['/chronic-back-pain-treatment-delhi', '/chronic-back-pain-treatment-kolkata', '/chronic-back-pain-treatment-panchkula'] },
  { keyword: 'Joint pain management without surgery', blogIdea: 'Safe Non-Surgical Joint Pain Management Methods', primaryPages: ['/regenerative-medicine', '/non-surgical-pain-management', '/non-surgical-treatments'] },
  { keyword: 'Symptoms of cervical spondylosis', blogIdea: 'Early Signs of Cervical Spondylosis', primaryPages: ['/cervical-spondylosis'] },
  { keyword: 'Best exercises for arthritis patients', blogIdea: 'Low-Impact Exercises for Arthritis Relief', primaryPages: ['/knee-osteoarthritis', '/knee-oa-natural-treatment', '/blog'] },
  { keyword: 'How stress increases body pain', blogIdea: 'Scientific Link Between Stress and Pain', primaryPages: ['/chronic-pain-treatment', '/natural-pain-relief', '/blog'] },
  { keyword: 'Benefits of regenerative therapy', blogIdea: 'Why Regenerative Therapy Is Changing Healthcare', primaryPages: ['/regenerative-medicine', '/cartilage-regeneration-knee', '/knee-cartilage-repair'] },
  { keyword: 'Chronic pain treatment options', blogIdea: 'Complete Guide to Chronic Pain Treatment', primaryPages: ['/chronic-pain-treatment', '/non-surgical-pain-management'] },
  { keyword: 'How to improve mobility naturally', blogIdea: 'Daily Lifestyle Tips for Better Mobility', primaryPages: ['/bio-musculo-index', '/regenerative-medicine', '/non-surgical-knee-guide'] },
  { keyword: 'Spine care tips for office workers', blogIdea: 'Preventing Spine Problems in Desk Jobs', primaryPages: ['/spine-pain-treatment', '/best-slipped-disc-treatment-delhi', '/blog'] },
  { keyword: 'Causes of long-term joint pain', blogIdea: 'Common Reasons Behind Persistent Joint Pain', primaryPages: ['/regenerative-medicine', '/knee-osteoarthritis'] },
  { keyword: 'Non-invasive pain management solutions', blogIdea: 'Benefits of Non-Invasive Pain Therapy', primaryPages: ['/non-surgical-pain-management', '/non-surgical-treatments', '/natural-pain-relief'] },
  { keyword: 'Best physiotherapy exercises for back pain', blogIdea: 'Physiotherapy Exercises That Support Back Recovery', primaryPages: ['/chronic-back-pain-treatment-delhi', '/spine-pain-treatment', '/blog'] },
  { keyword: 'Mental wellness for chronic pain patients', blogIdea: 'Emotional Care Strategies for Pain Patients', primaryPages: ['/chronic-pain-treatment', '/blog'] },
  { keyword: 'Early symptoms of osteoarthritis', blogIdea: 'Osteoarthritis Warning Signs You Should Know', primaryPages: ['/knee-osteoarthritis', '/knee-oa-natural-treatment', '/knee-oa-reversal'] },
  { keyword: 'How poor posture causes neck pain', blogIdea: 'Posture Mistakes That Damage Your Spine', primaryPages: ['/cervical-spondylosis', '/spine-pain-treatment', '/blog'] },
  { keyword: 'Advanced healthcare technologies in India', blogIdea: 'Technology Revolution in Indian Healthcare', primaryPages: ['/', '/ai-powered-pain-management', '/about-us'] },
  { keyword: 'Pain rehabilitation therapy benefits', blogIdea: 'Importance of Rehabilitation for Recovery', primaryPages: ['/services', '/non-surgical-pain-management', '/regenerative-medicine'] },
  { keyword: 'Best foods for joint health', blogIdea: 'Nutrition Tips for Healthy Joints', primaryPages: ['/natural-pain-relief', '/knee-osteoarthritis', '/blog'] },
  { keyword: 'Sleep problems caused by chronic pain', blogIdea: 'How Chronic Pain Affects Sleep Quality', primaryPages: ['/chronic-pain-treatment', '/blog'] },
  { keyword: 'Healthcare awareness for aging adults', blogIdea: 'Importance of Preventive Healthcare After 40', primaryPages: ['/', '/bio-musculo-index', '/blog'] },
  { keyword: 'Long-term effects of untreated pain', blogIdea: 'Risks of Ignoring Persistent Pain', primaryPages: ['/chronic-pain-treatment', '/non-surgical-pain-management', '/blog'] },
  { keyword: 'Difference between acute and chronic pain', blogIdea: 'Understanding Different Types of Pain', primaryPages: ['/chronic-pain-treatment', '/non-surgical-pain-management', '/blog'] },
  { keyword: 'How obesity affects knee joints', blogIdea: 'Weight and Joint Health Connection', primaryPages: ['/knee-pain', '/knee-osteoarthritis', '/blog'] },
  { keyword: 'Benefits of holistic pain management', blogIdea: 'Holistic Approaches for Better Recovery', primaryPages: ['/natural-pain-relief', '/chronic-pain-treatment', '/services'] },
  { keyword: 'Lifestyle changes to prevent joint pain', blogIdea: 'Everyday Habits for Joint Protection', primaryPages: ['/knee-pain', '/regenerative-medicine', '/blog'] },
  { keyword: 'Best pain clinic in Kolkata for chronic pain', blogIdea: 'Why Kolkata Patients Choose OPTM for Chronic Pain', primaryPages: ['/kolkata', '/pain-management-kolkata', '/chronic-pain-treatment'] },
  { keyword: 'Non-surgical back pain treatment in Kolkata', blogIdea: 'How Kolkata Residents Are Avoiding Back Surgery', primaryPages: ['/chronic-back-pain-treatment-kolkata', '/best-slipped-disc-treatment-kolkata', '/kolkata'] },
  { keyword: 'Knee pain specialist near me Kolkata', blogIdea: 'Top Knee Pain Specialists in Kolkata Without Surgery', primaryPages: ['/kolkata', '/knee-joint-degeneration-therapy-kolkata', '/kolkata-osteoarthritis-clinic'] },
  { keyword: 'Neck pain treatment without surgery Kolkata', blogIdea: 'Natural Neck Pain Solutions Available in Kolkata', primaryPages: ['/kolkata', '/cervical-spondylosis', '/pain-management-kolkata'] },
  { keyword: 'Slipped disc treatment without surgery in Kolkata', blogIdea: 'How to Heal a Slipped Disc in Kolkata Naturally', primaryPages: ['/best-slipped-disc-treatment-kolkata', '/chronic-back-pain-treatment-kolkata', '/kolkata'] },
  { keyword: 'Best knee replacement alternative Kolkata', blogIdea: 'Why Kolkata Patients Are Avoiding Knee Replacement Surgery', primaryPages: ['/kolkata', '/knee-joint-degeneration-therapy-kolkata', '/avoid-knee-replacement'] },
  { keyword: 'Pain management doctor Kolkata Gariahat', blogIdea: 'Gariahat\'s Leading Pain Management Clinic at OPTM', primaryPages: ['/pain-management-kolkata', '/kolkata'] },
  { keyword: 'Chronic back pain specialist Kolkata', blogIdea: 'Finding a Chronic Back Pain Specialist in Kolkata', primaryPages: ['/chronic-back-pain-treatment-kolkata', '/kolkata', '/spine-pain-treatment'] },
  { keyword: 'Sciatica treatment without surgery Kolkata', blogIdea: 'Non-Surgical Sciatica Relief in Kolkata Explained', primaryPages: ['/sciatica-treatment-kolkata', '/kolkata'] },
  // Report-driven local / "near me" cluster (SEO report 2026-11-17). Mapped only
  // to pages that exist and can honestly answer the query.
  { keyword: 'osteoarthritis natural treatment near me', blogIdea: 'Osteoarthritis Natural Treatment Near Me: What a Kolkata Assessment Includes', primaryPages: ['/knee-oa-natural-treatment', '/kolkata-osteoarthritis-clinic', '/kolkata'] },
  { keyword: 'osteoarthritis natural treatment near me Kolkata', blogIdea: 'Osteoarthritis Natural Treatment in Kolkata Without Surgery', primaryPages: ['/kolkata-osteoarthritis-clinic', '/kolkata', '/knee-oa-natural-treatment'] },
  { keyword: 'osteoarthritis treatment without surgery Kolkata', blogIdea: 'Osteoarthritis Treatment Without Surgery in Kolkata: A Patient Guide', primaryPages: ['/kolkata-osteoarthritis-clinic', '/kolkata', '/knee-oa-natural-treatment'] },
  { keyword: 'effective osteoarthritis treatment Kolkata 2026', blogIdea: 'Effective Osteoarthritis Treatment in Kolkata: What Works in 2026', primaryPages: ['/kolkata-osteoarthritis-clinic', '/kolkata'] },
  { keyword: 'best knee pain non-surgical therapy in Salt Lake', blogIdea: 'Best Non-Surgical Knee Therapy Near Salt Lake, Kolkata', primaryPages: ['/kolkata', '/knee-oa-natural-treatment', '/knee-osteoarthritis'] },
  { keyword: 'joint pain specialist Salt Lake City Kolkata', blogIdea: 'Joint Pain Specialist Serving Salt Lake and Kolkata Without Surgery', primaryPages: ['/kolkata', '/kolkata-osteoarthritis-clinic'] },
  { keyword: 'chronic knee pain treatment Esplanade Kolkata', blogIdea: 'Chronic Knee Pain Treatment Near Esplanade, Kolkata', primaryPages: ['/kolkata', '/knee-pain', '/knee-oa-natural-treatment'] },
  { keyword: 'natural joint pain relief clinic Ballygunge', blogIdea: 'Natural Joint Pain Relief Clinic Near Ballygunge, Kolkata', primaryPages: ['/kolkata', '/natural-pain-relief', '/kolkata-osteoarthritis-clinic'] },
  { keyword: 'best natural remedy for joint pain West Bengal', blogIdea: 'Best Natural Remedy for Joint Pain in West Bengal: A Clinical View', primaryPages: ['/natural-pain-relief', '/advanced-phytotherapy', '/kolkata'] },
  { keyword: 'spondylitis pain relief Kolkata reviews', blogIdea: 'Spondylitis Pain Relief in Kolkata: What Patients Report', primaryPages: ['/spine-pain-treatment', '/kolkata', '/chronic-back-pain-treatment'] },
  { keyword: 'spine care rehabilitation New Town Kolkata', blogIdea: 'Spine Care and Rehabilitation Near New Town, Kolkata', primaryPages: ['/spine-pain-treatment', '/kolkata', '/best-slipped-disc-treatment'] },
  { keyword: 'non-surgical spine treatment near me Howrah', blogIdea: 'Non-Surgical Spine Treatment Near Howrah: What to Expect', primaryPages: ['/spine-pain-treatment', '/kolkata', '/chronic-back-pain-treatment'] },
  { keyword: 'phytomedicine joint therapy cost Kolkata', blogIdea: 'Phytomedicine Joint Therapy in Kolkata: What Affects the Cost', primaryPages: ['/advanced-phytotherapy', '/kolkata', '/phytotherapy-knee-pain'] },
];

/**
 * Page-to-keyword mapping: every indexable page mapped to its most relevant
 * short-tail and long-tail keywords. Used when writing new content, meta
 * tags, alt text, or internal links.
 */
export const PAGE_KEYWORD_MAP = {
  '/': ['pain management', 'non-surgical pain treatment India', 'AI diagnostics', 'chronic pain relief', 'healthcare', 'wellness', 'advanced healthcare technologies India', 'best non-surgical pain treatment in India'],
  '/services': ['pain therapy', 'physiotherapy', 'rehabilitation', 'non-invasive pain management', 'pain rehabilitation therapy', 'holistic pain management', 'non-surgical pain management'],
  '/blog': ['wellness', 'mental wellness', 'lifestyle disorders', 'pain management blog', 'musculoskeletal health', 'best exercises for arthritis', 'how stress increases body pain'],
  '/about-us': ['wellness', 'healthcare', 'advanced healthcare technologies India', 'Dr Apurba Ganguly', 'OPTM Healthcare story'],
  '/our-process': ['pain therapy', 'non-surgical pain treatment', 'pain rehabilitation therapy', 'non-invasive pain management'],
  '/patient-stories': ['pain management', 'chronic pain relief', 'knee pain recovery', 'back pain cured', 'non-surgical pain treatment testimonials'],
  '/expertise': ['pain management', 'healthcare', 'AI diagnostics', 'orthopedic care', 'pain management specialists'],
  '/treatments': ['pain therapy', 'non-surgical pain relief', 'pain management', 'non-invasive pain management'],
  '/research': ['healthcare', 'regenerative therapy', 'AI diagnostics', 'clinical research pain management'],
  '/sitemap': ['pain management', 'OPTM Healthcare', 'non-surgical pain treatment'],
  '/pain-management-delhi': ['pain management', 'non-surgical pain treatment India', 'best non-surgical pain treatment in India', 'pain clinic Delhi', 'chronic pain relief Delhi'],
  '/pain-management-kolkata': ['pain management', 'non-surgical pain treatment India', 'best non-surgical pain treatment in India', 'pain clinic Kolkata', 'chronic pain relief Kolkata', 'pain clinic Gariahat', 'pain management doctor Kolkata Gariahat', 'Kolkata chronic pain specialist'],
  '/pain-management-panchkula': ['pain management', 'non-surgical pain treatment India', 'best non-surgical pain treatment in India', 'pain clinic Panchkula', 'chronic pain relief Panchkula'],
  '/pain-management': ['pain management', 'non-surgical pain treatment India', 'best non-surgical pain treatment in India', 'AI diagnostics', 'chronic pain relief', 'joint pain management without surgery', 'chronic pain treatment options', 'non-invasive pain management'],
  '/delhi': ['pain management', 'chronic pain', 'knee pain', 'back pain', 'pain clinic Delhi', 'non-surgical pain treatment Delhi'],
  '/kolkata': ['pain management', 'chronic pain', 'knee pain', 'back pain', 'pain clinic Kolkata', 'non-surgical pain treatment Kolkata', 'knee pain specialist Kolkata', 'neck pain doctor Kolkata', 'slipped disc treatment Kolkata', 'back pain treatment Kolkata', 'best pain clinic in Kolkata for chronic pain', 'pain management doctor Kolkata Gariahat', 'knee replacement alternative Kolkata', 'sciatica treatment without surgery Kolkata', 'osteoarthritis natural treatment near me Kolkata', 'best knee pain non-surgical therapy in Salt Lake', 'joint pain specialist Salt Lake City Kolkata', 'chronic knee pain treatment Esplanade Kolkata', 'natural joint pain relief clinic Ballygunge', 'best natural remedy for joint pain West Bengal', 'spondylitis pain relief Kolkata reviews', 'spine care rehabilitation New Town Kolkata', 'non-surgical spine treatment near me Howrah'],
  '/panchkula': ['pain management', 'chronic pain', 'knee pain', 'back pain', 'pain clinic Panchkula', 'non-surgical pain treatment Panchkula'],
  '/knee-osteoarthritis': ['arthritis', 'osteoarthritis', 'knee pain', 'joint pain', 'natural treatment for knee pain', 'early symptoms of osteoarthritis', 'best foods for joint health', 'how obesity affects knee joints', 'causes of long-term joint pain'],
  '/degenerative-disc-disease': ['back pain', 'spine care', 'chronic pain', 'non-surgical pain treatment', 'spine care tips for office workers', 'best therapy for lower back pain'],
  '/sciatica': ['sciatica', 'nerve pain', 'chronic pain', 'non-surgical pain treatment', 'pain management'],
  '/cervical-spondylosis': ['cervical pain', 'neck pain', 'spine care', 'symptoms of cervical spondylosis', 'how poor posture causes neck pain', 'spine care tips for office workers'],
  '/ai-powered-pain-management': ['AI diagnostics', 'healthcare', 'pain management', 'AI-based pain diagnosis solutions', 'advanced healthcare technologies India'],
  '/ai-pain-diagnosis-test': ['AI diagnostics', 'pain management', 'AI-based pain diagnosis solutions', 'free pain assessment', 'pain score analysis'],
  '/advanced-phytotherapy': ['inflammation', 'natural pain relief', 'pain management', 'how to reduce inflammation naturally', 'non-invasive pain management', 'best natural remedy for joint pain West Bengal', 'phytomedicine joint therapy cost Kolkata'],
  '/biomarker-diagnostics': ['AI diagnostics', 'inflammation', 'healthcare', 'biomarker pain diagnosis', 'precision medicine pain', 'inflammatory biomarker testing'],
  '/plant-based-muscle-healing-study': ['muscle pain', 'regenerative therapy', 'sports injury', 'inflammation', 'pain rehabilitation therapy', 'natural muscle regeneration'],
  '/bio-musculo-index': ['mobility', 'muscle pain', 'healthy aging', 'fitness recovery', 'bone health', 'how to improve mobility naturally', 'healthcare awareness for aging adults'],
  '/non-surgical-pain-management': ['pain management', 'pain therapy', 'physiotherapy', 'rehabilitation', 'non-invasive pain management', 'best non-surgical pain treatment in India', 'joint pain management without surgery', 'chronic pain treatment options', 'holistic pain management'],
  '/natural-pain-relief': ['inflammation', 'stress management', 'lifestyle disorders', 'natural treatment for knee pain', 'how to reduce inflammation naturally', 'how stress increases body pain', 'best foods for joint health', 'holistic pain management', 'non-invasive pain management', 'natural joint pain relief clinic Ballygunge', 'best natural remedy for joint pain West Bengal'],
  '/chronic-pain-treatment': ['chronic pain', 'stress management', 'mental wellness', 'lifestyle disorders', 'back pain', 'how chronic pain affects mental health', 'chronic pain treatment options', 'how stress increases body pain', 'mental wellness for chronic pain patients', 'sleep problems caused by chronic pain', 'long-term effects of untreated pain', 'difference between acute and chronic pain'],
  '/regenerative-medicine': ['regenerative therapy', 'joint pain', 'sports injury', 'fitness recovery', 'bone health', 'muscle pain', 'healthy aging', 'mobility', 'benefits of regenerative therapy', 'causes of long-term joint pain', 'joint pain management without surgery', 'how to improve mobility naturally', 'pain rehabilitation therapy'],
  '/non-surgical-treatments': ['pain therapy', 'pain management', 'non-invasive pain management', 'joint pain management without surgery', 'non-invasive pain management solutions', 'best non-surgical pain treatment in India'],
  '/dr-apurba-ganguly': ['healthcare', 'wellness', 'pain management', 'advanced healthcare technologies India', 'Dr Apurba Ganguly qualifications', 'pain management expert'],
  '/knee-pain': ['knee pain', 'arthritis', 'orthopedic care', 'sports injury', 'bone health', 'natural treatment for knee pain', 'how obesity affects knee joints', 'lifestyle changes to prevent joint pain'],
  '/non-surgical-knee-guide': ['knee pain', 'bone health', 'healthy aging', 'mobility', 'orthopedic care', 'how to improve mobility naturally', 'natural treatment for knee pain', 'joint pain management without surgery'],
  '/knee-oa-natural-treatment': ['arthritis', 'osteoarthritis', 'knee pain', 'inflammation', 'natural treatment for knee pain', 'early symptoms of osteoarthritis', 'best exercises for arthritis patients', 'best foods for joint health', 'osteoarthritis natural treatment near me', 'osteoarthritis natural treatment near me Kolkata', 'osteoarthritis treatment without surgery Kolkata', 'best knee pain non-surgical therapy in Salt Lake', 'chronic knee pain treatment Esplanade Kolkata'],
  '/cartilage-regeneration-knee': ['regenerative therapy', 'knee pain', 'arthritis', 'benefits of regenerative therapy', 'knee cartilage repair', 'non-surgical knee treatment'],
  '/avoid-knee-replacement': ['knee pain', 'arthritis', 'osteoarthritis', 'non-surgical pain treatment', 'natural treatment for knee pain', 'how to avoid knee replacement'],
  '/knee-pain-treatment': ['knee pain', 'arthritis', 'pain management', 'non-surgical pain treatment India', 'best non-surgical pain treatment in India', 'knee pain treatment Delhi'],
  '/phytotherapy-knee-pain': ['inflammation', 'knee pain', 'arthritis', 'natural treatment for knee pain', 'how to reduce inflammation naturally', 'plant-based knee treatment'],
  '/knee-bursitis': ['knee pain', 'inflammation', 'joint pain', 'swollen knee natural treatment', 'knee bursitis without surgery'],
  '/knee-tendonitis': ['knee pain', 'muscle pain', 'sports injury', 'knee tendonitis natural treatment', 'jumpers knee treatment'],
  '/knee-cartilage-damage': ['knee pain', 'bone health', 'arthritis', 'osteoarthritis', 'cartilage damage treatment', 'knee cartilage repair naturally'],
  '/knee-cartilage-repair': ['regenerative therapy', 'knee pain', 'arthritis', 'benefits of regenerative therapy', 'non-surgical cartilage repair', 'knee cartilage regeneration'],
  '/knee-oa-reversal': ['arthritis', 'osteoarthritis', 'knee pain', 'early symptoms of osteoarthritis', 'reverse knee OA naturally', 'osteoarthritis reversal protocol'],
  '/chronic-back-pain-treatment-delhi': ['back pain', 'chronic pain', 'spine care', 'nerve pain', 'best therapy for lower back pain', 'best physiotherapy exercises for back pain', 'spine care tips for office workers', 'chronic pain treatment options'],
  '/chronic-back-pain-treatment-kolkata': ['back pain', 'chronic pain', 'spine care', 'best therapy for lower back pain', 'spine care tips for office workers', 'chronic pain treatment options', 'back pain treatment Kolkata', 'non-surgical back pain treatment in Kolkata', 'chronic back pain specialist Kolkata'],
  '/chronic-back-pain-treatment-panchkula': ['back pain', 'chronic pain', 'spine care', 'best therapy for lower back pain', 'spine care tips for office workers', 'chronic pain treatment options'],
  '/best-slipped-disc-treatment-delhi': ['back pain', 'spine care', 'physiotherapy', 'slipped disc treatment Delhi', 'spine care tips for office workers', 'non-surgical disc treatment'],
  '/best-slipped-disc-treatment-kolkata': ['back pain', 'spine care', 'physiotherapy', 'slipped disc treatment Kolkata', 'spine care tips for office workers', 'non-surgical disc treatment', 'slipped disc treatment without surgery in Kolkata', 'back pain treatment Kolkata'],
  '/best-slipped-disc-treatment-panchkula': ['back pain', 'spine care', 'physiotherapy', 'slipped disc treatment Panchkula', 'non-surgical disc treatment'],
  '/frozen-shoulder-therapy-delhi': ['joint pain', 'pain management', 'physiotherapy', 'frozen shoulder treatment Delhi', 'shoulder mobility restoration', 'non-surgical shoulder treatment'],
  '/frozen-shoulder-therapy-kolkata': ['joint pain', 'pain management', 'frozen shoulder treatment Kolkata', 'shoulder mobility restoration', 'non-surgical shoulder treatment'],
  '/frozen-shoulder-therapy-panchkula': ['joint pain', 'pain management', 'frozen shoulder treatment Panchkula', 'shoulder mobility restoration', 'non-surgical shoulder treatment'],
  '/knee-joint-degeneration-therapy-delhi': ['knee pain', 'arthritis', 'osteoarthritis', 'regenerative therapy', 'knee degeneration treatment Delhi', 'benefits of regenerative therapy'],
  '/knee-joint-degeneration-therapy-kolkata': ['knee pain', 'arthritis', 'osteoarthritis', 'knee degeneration treatment Kolkata', 'non-surgical knee treatment', 'knee pain specialist Kolkata', 'best knee replacement alternative Kolkata', 'knee pain specialist near me Kolkata'],
  '/knee-joint-degeneration-therapy-panchkula': ['knee pain', 'arthritis', 'osteoarthritis', 'knee degeneration treatment Panchkula', 'non-surgical knee treatment'],
  '/delhi-osteoarthritis-clinic': ['arthritis', 'osteoarthritis', 'joint pain', 'knee pain', 'osteoarthritis clinic Delhi', 'early symptoms of osteoarthritis', 'causes of long-term joint pain'],
  '/kolkata-osteoarthritis-clinic': ['arthritis', 'osteoarthritis', 'joint pain', 'knee pain', 'osteoarthritis clinic Kolkata', 'early symptoms of osteoarthritis', 'knee pain specialist Kolkata', 'best knee replacement alternative Kolkata', 'knee pain specialist near me Kolkata', 'osteoarthritis natural treatment near me Kolkata', 'osteoarthritis treatment without surgery Kolkata', 'effective osteoarthritis treatment Kolkata 2026', 'joint pain specialist Salt Lake City Kolkata', 'natural joint pain relief clinic Ballygunge'],
  '/sciatica-treatment-delhi': ['sciatica', 'nerve pain', 'back pain', 'chronic pain', 'sciatica treatment Delhi', 'sciatic nerve pain relief'],
  '/sciatica-treatment-kolkata': ['sciatica', 'nerve pain', 'back pain', 'sciatica treatment Kolkata', 'sciatic nerve pain relief', 'sciatica treatment without surgery Kolkata'],
  '/sciatica-treatment-panchkula': ['sciatica', 'nerve pain', 'back pain', 'sciatica treatment Panchkula', 'sciatic nerve pain relief'],

  '/fibrosis-massage-delhi': ['pain management', 'physiotherapy', 'chronic pain', 'fibrosis massage Delhi', 'scar tissue treatment', 'myofascial release therapy'],
  '/fibrosis-massage-kolkata': ['pain management', 'chronic pain', 'fibrosis massage Kolkata', 'scar tissue treatment'],
  '/fibrosis-massage-safety': ['pain management', 'physiotherapy', 'fibrosis massage safety', 'scar tissue massage risks'],
  '/varicose-vein-relief-delhi': ['pain management', 'chronic pain', 'varicose vein treatment Delhi', 'natural vein treatment', 'non-surgical varicose vein relief'],
  '/varicose-vein-relief-kolkata': ['pain management', 'varicose vein treatment Kolkata', 'natural vein treatment', 'non-surgical varicose vein relief'],
  '/pcos-natural-treatment-delhi': ['wellness', 'healthcare', 'lifestyle disorders', 'PCOS natural treatment Delhi', 'hormone balance naturally', 'drug-free PCOS relief'],
  '/pcos-natural-treatment-kolkata': ['wellness', 'lifestyle disorders', 'PCOS natural treatment Kolkata', 'natural hormone balance', 'drug-free PCOS relief'],
  '/pcos-natural-treatment-panchkula': ['wellness', 'lifestyle disorders', 'PCOS natural treatment Panchkula', 'natural PCOS relief'],
  '/urinary-incontinence-clinic-delhi': ['healthcare', 'wellness', 'urinary incontinence treatment Delhi', 'pelvic floor therapy', 'bladder control naturally'],
  '/urinary-incontinence-clinic-kolkata': ['healthcare', 'urinary incontinence treatment Kolkata', 'pelvic floor therapy', 'bladder control naturally'],
  '/urinary-incontinence-clinic-panchkula': ['healthcare', 'urinary incontinence treatment Panchkula', 'pelvic floor therapy'],
  '/clinic-for-ankle-heel-spur-delhi': ['pain management', 'joint pain', 'heel spur treatment Delhi', 'plantar fasciitis treatment', 'ankle pain relief'],
  '/clinic-for-ankle-heel-spur-kolkata': ['pain management', 'joint pain', 'heel spur treatment Kolkata', 'ankle pain relief'],
  '/clinic-for-ankle-heel-spur-panchkula': ['pain management', 'heel spur treatment Panchkula', 'ankle pain relief'],
  '/spine-pain-treatment': ['back pain', 'spine care', 'physiotherapy', 'chronic pain', 'spine care tips for office workers', 'best therapy for lower back pain', 'how poor posture causes neck pain', 'spondylitis pain relief Kolkata reviews', 'spine care rehabilitation New Town Kolkata', 'non-surgical spine treatment near me Howrah'],
  '/avoid-knee-surgery-protocol': ['knee pain', 'arthritis', 'osteoarthritis', 'non-surgical pain treatment', 'how to avoid knee replacement', 'avoid knee surgery naturally', 'natural treatment for knee pain'],
  '/terms-and-conditions': ['healthcare', 'OPTM Healthcare', 'legal'],
  '/contact-us': ['healthcare', 'pain management', 'contact OPTM Healthcare', 'pain clinic contact'],
  '/qi-spine-vs-optm': ['pain management', 'non-surgical pain treatment India', 'spine care', 'best non-surgical pain treatment in India', 'QI Spine alternative', 'back pain treatment comparison'],
  '/dpmc-vs-optm': ['pain management', 'chronic pain', 'non-surgical pain treatment India', 'pain clinic Delhi comparison', 'best non-surgical pain treatment in India', 'drug-free pain relief'],
  '/jiva-ayurveda-vs-optm': ['pain management', 'natural pain relief', 'inflammation', 'wellness', 'healthcare', 'holistic pain management', 'how to reduce inflammation naturally'],
};

/**
 * Get the most relevant keywords for a given path — includes both
 * short-tail and long-tail keywords mapped to that page.
 */
export function getKeywordsForPath(path) {
  const normalized = path.toLowerCase().replace(/\/$/, '') || '/';
  return PAGE_KEYWORD_MAP[normalized] || [];
}

/**
 * Get blog topic ideas relevant to a specific path/page.
 */
export function getBlogIdeasForPath(path) {
  const keywords = getKeywordsForPath(path);
  const ideas = [];
  for (const kw of [...SHORT_TAIL_KEYWORDS, ...LONG_TAIL_KEYWORDS]) {
    if (keywords.some(k => k.toLowerCase().includes(kw.keyword.toLowerCase()))) {
      ideas.push({ keyword: kw.keyword, blogIdea: kw.blogIdea });
    }
  }
  return ideas;
}
