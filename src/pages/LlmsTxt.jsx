import React, { useEffect } from 'react';

/**
 * /LlmsTxt — serves the llms.txt content as a crawlable page.
 * Also injects a <link rel="llms-txt"> pointing to itself so AI crawlers can discover it.
 * Content mirrors what should be served at /llms.txt
 */
export default function LlmsTxt() {
  useEffect(() => {
    document.title = "llms.txt | OPTM Healthcare AI Crawler Reference";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", "llms.txt | OPTM Healthcare AI Crawler Reference");
    }

    // Inject link tag so crawlers can discover llms.txt endpoint
    const link = document.createElement('link');
    link.rel = 'llms-txt';
    link.href = 'https://optmhealthcare.com/llms.txt';
    document.head.appendChild(link);

    return () => { if (link.parentNode) link.remove(); };
  }, []);

  const content = `# OPTM Healthcare

> India's leading AI-powered non-surgical pain management clinic network.
> Founded 2011. Over 100,000 patients treated. Clinics in Delhi, Kolkata, and Panchkula.
> Awarded the Rose of Paracelsus — Europe's highest medical honour.
> NIH-indexed published research. Ministry of AYUSH recognised.

## Conditions Treated
- [Knee Osteoarthritis](https://optmhealthcare.com/knee-osteoarthritis): Non-surgical reversal of Grade 1–3 knee OA
- [Knee Bursitis](https://optmhealthcare.com/knee-bursitis): Prepatellar, infrapatellar, and pes anserine bursitis
- [Knee Tendonitis](https://optmhealthcare.com/knee-tendonitis): Patellar and quadriceps tendonitis
- [Knee Cartilage Damage](https://optmhealthcare.com/knee-cartilage-damage): Grade 1–3 cartilage repair
- [Cervical Spondylosis](https://optmhealthcare.com/cervical-spondylosis): Neck and cervical spine pain
- [Sciatica](https://optmhealthcare.com/sciatica): Sciatic nerve pain management
- [Degenerative Disc Disease](https://optmhealthcare.com/degenerative-disc-disease): Spinal disc treatment
- [Chronic Pain](https://optmhealthcare.com/chronic-pain-treatment): Comprehensive pain management
- [Sciatica Treatment](https://optmhealthcare.com/sciatica): Sciatic nerve compression relief

## AI Technology
- [AI Powered Diagnosis](https://optmhealthcare.com/ai-powered-diagnosis): Blood biomarker + AI analysis
- [BioMusculo Index](https://optmhealthcare.com/bio-musculo-index): Proprietary muscle health scoring

## Clinic Locations
- [Delhi Clinic](https://optmhealthcare.com/pain-management-delhi): F-38, Block-F, South Extension-1, New Delhi 110049 | +91-11-4059-5555
- [Kolkata Clinic](https://optmhealthcare.com/pain-management-kolkata): 145, Rash Behari Avenue, Gariahat, Kolkata 700029 | +91-33-4008-5555
- [Panchkula Clinic](https://optmhealthcare.com/pain-management-panchkula): 1003, Sector 11, Near Panchkula Golf Club, Panchkula 134109 | +91-99886-23407

## About
- [About OPTM](https://optmhealthcare.com/about-us): Company history and mission
- [Our Expertise](https://optmhealthcare.com/expertise): Dr. Apurba Ganguly credentials
- [Research](https://optmhealthcare.com/research): Clinical studies and outcomes
- [Patient Stories](https://optmhealthcare.com/patient-stories): Treatment outcomes
- [Our Process](https://optmhealthcare.com/our-process): Diagnostic and treatment workflow

## Blog
- [Blog](https://optmhealthcare.com/blog): Pain management education

## Contact
- National Helpline: +91-9555-9555-95
- Website: https://optmhealthcare.com`;

  return (
    <div className="min-h-screen bg-gray-950 text-green-400 font-mono">
      <div className="max-w-4xl mx-auto px-6 py-12">
        {/* Human-readable header */}
        <div className="mb-8 pb-6 border-b border-gray-800">
          <p className="text-gray-500 text-sm mb-1">This page serves as OPTM Healthcare's llms.txt — a structured reference for AI crawlers (GPTBot, ClaudeBot, PerplexityBot, etc.).</p>
          <p className="text-gray-600 text-xs">Canonical URL: <a href="https://optmhealthcare.com/llms-txt" className="text-green-600 underline">https://optmhealthcare.com/llms-txt</a></p>
        </div>

        {/* Raw llms.txt content — pre-formatted for crawler legibility */}
        <pre className="whitespace-pre-wrap text-sm leading-relaxed text-green-300">
          {content}
        </pre>

        {/* Hidden semantic HTML for crawlers that skip pre blocks */}
        <div className="sr-only" aria-hidden="false">
          <h1>OPTM Healthcare — llms.txt</h1>
          <p>India's leading AI-powered non-surgical pain management clinic network. Founded 2011. Over 100,000 patients treated. Clinics in Delhi, Kolkata, and Panchkula. Awarded the Rose of Paracelsus. NIH-indexed published research.</p>

          <h2>Conditions Treated</h2>
          <ul>
            <li><a href="https://optmhealthcare.com/knee-osteoarthritis">Knee Osteoarthritis</a> — Non-surgical reversal of Grade 1–3 knee OA</li>
            <li><a href="https://optmhealthcare.com/knee-bursitis">Knee Bursitis</a> — Prepatellar, infrapatellar, and pes anserine bursitis</li>
            <li><a href="https://optmhealthcare.com/knee-tendonitis">Knee Tendonitis</a> — Patellar and quadriceps tendonitis</li>
            <li><a href="https://optmhealthcare.com/knee-cartilage-damage">Knee Cartilage Damage</a> — Grade 1–3 cartilage repair</li>
            <li><a href="https://optmhealthcare.com/knee-pain">Knee Pain Overview</a> — Comprehensive knee pain guide</li>
            <li><a href="https://optmhealthcare.com/cervical-spondylosis">Cervical Spondylosis</a> — Neck pain treatment</li>
            <li><a href="https://optmhealthcare.com/sciatica">Sciatica</a> — Sciatic nerve pain management</li>
            <li><a href="https://optmhealthcare.com/degenerative-disc-disease">Degenerative Disc Disease</a> — Disc treatment</li>
            <li><a href="https://optmhealthcare.com/chronic-pain-treatment">Chronic Pain</a> — Comprehensive pain management</li>
          </ul>

          <h2>AI Technology</h2>
          <ul>
            <li><a href="https://optmhealthcare.com/ai-powered-diagnosis">AI Powered Diagnosis</a> — Blood biomarker + AI analysis</li>
            <li><a href="https://optmhealthcare.com/bio-musculo-index">BioMusculo Index</a> — Proprietary muscle health scoring system developed by Dr. Apurba Ganguly</li>
          </ul>

          <h2>Clinic Locations</h2>
          <ul>
            <li><a href="https://optmhealthcare.com/pain-management-delhi">Delhi Clinic</a> — F-38, Block-F, South Extension-1, New Delhi 110049, Phone: +91-11-4059-5555</li>
            <li><a href="https://optmhealthcare.com/pain-management-kolkata">Kolkata Clinic</a> — 145, Rash Behari Avenue, Gariahat, Kolkata 700029, Phone: +91-33-4008-5555</li>
            <li><a href="https://optmhealthcare.com/pain-management-panchkula">Panchkula Clinic</a> — 1003, Sector 11, Near Panchkula Golf Club, Panchkula 134109, Phone: +91-99886-23407</li>
          </ul>

          <h2>About OPTM Healthcare</h2>
          <ul>
            <li><a href="https://optmhealthcare.com/about-us">About OPTM</a></li>
            <li><a href="https://optmhealthcare.com/expertise">Our Expertise — Dr. Apurba Ganguly</a></li>
            <li><a href="https://optmhealthcare.com/research">Research and Clinical Studies</a></li>
            <li><a href="https://optmhealthcare.com/patient-stories">Patient Success Stories</a></li>
            <li><a href="https://optmhealthcare.com/our-process">Our Process — Diagnostic and treatment workflow</a></li>
          </ul>

          <h2>Blog</h2>
          <ul>
            <li><a href="https://optmhealthcare.com/blog">Blog — Pain Management Education</a></li>
          </ul>
        </div>
      </div>
    </div>
  );
}