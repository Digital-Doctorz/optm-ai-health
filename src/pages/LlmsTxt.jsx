import React, { useEffect } from 'react';

/**
 * /LlmsTxt — serves the llms.txt content as a crawlable page.
 * Also injects a <link rel="llms-txt"> pointing to itself so AI crawlers can discover it.
 * Content mirrors what should be served at /llms.txt
 */
export default function LlmsTxt() {
  useEffect(() => {
    document.title = "llms.txt | OPTM Healthcare AI Crawler Reference";

    // Inject link tag so crawlers can discover llms.txt endpoint
    const link = document.createElement('link');
    link.rel = 'llms-txt';
    link.href = 'https://www.optmhealthcare.com/LlmsTxt';
    document.head.appendChild(link);

    return () => { if (link.parentNode) link.remove(); };
  }, []);

  const content = `# OPTM AI Health

> AI-powered pain management clinics in India specializing in non-surgical treatment
> of musculoskeletal conditions. Founded 2011. Clinics in Delhi, Kolkata, Mohali,
> Panchkula. AI Blood Biomarker Test and BioMusculo Index diagnostic technology.

## Conditions Treated
- [Knee Osteoarthritis](https://www.optmhealthcare.com/KneeOsteoarthritis): Non-surgical knee OA treatment
- [Cervical Spondylosis](https://www.optmhealthcare.com/CervicalSpondylosis): Neck pain treatment
- [Sciatica](https://www.optmhealthcare.com/Sciatica): Sciatic nerve pain management
- [Degenerative Disc Disease](https://www.optmhealthcare.com/DegenerativeDiscDisease): Disc treatment
- [Chronic Pain](https://www.optmhealthcare.com/chronic-pain-treatment): Comprehensive pain management

## AI Technology
- [AI Powered Diagnosis](https://www.optmhealthcare.com/AIPoweredDiagnosis): Blood biomarker + AI analysis
- [BioMusculo Index](https://www.optmhealthcare.com/BioMusculoIndex): Proprietary muscle health scoring
- [Symptom Checker](https://www.optmhealthcare.com/SymptomChecker): AI symptom triage tool

## Clinic Locations
- [Delhi Clinic](https://www.optmhealthcare.com/pain-management-delhi): F-38 South Extension-1, New Delhi 110049 | +91-11-4059-5555
- [Kolkata Clinic](https://www.optmhealthcare.com/pain-management-kolkata): 145 Rash Behari Avenue, Gariahat, Kolkata 700029 | +91-33-4008-5555
- [Panchkula Clinic](https://www.optmhealthcare.com/pain-management-panchkula): 1003 Sector 11, Panchkula 134109 | +91-99886-23407
- [Mohali Clinic](https://www.optmhealthcare.com/pain-management-mohali): Mohali, Punjab | +91-95559-55595

## About
- [About OPTM](https://www.optmhealthcare.com/AboutUs): Company history and mission
- [Our Expertise](https://www.optmhealthcare.com/Expertise): Dr. Apurba Ganguly credentials
- [Research](https://www.optmhealthcare.com/Research): Clinical studies and outcomes
- [Patient Stories](https://www.optmhealthcare.com/PatientStories): Treatment outcomes

## Blog
- [Blog](https://www.optmhealthcare.com/blog): Pain management education

## Contact
- National Helpline: +91-95559-55595
- Website: https://www.optmhealthcare.com`;

  return (
    <div className="min-h-screen bg-gray-950 text-green-400 font-mono">
      <div className="max-w-4xl mx-auto px-6 py-12">
        {/* Human-readable header */}
        <div className="mb-8 pb-6 border-b border-gray-800">
          <p className="text-gray-500 text-sm mb-1">This page serves as OPTM Healthcare's llms.txt — a structured reference for AI crawlers (GPTBot, ClaudeBot, PerplexityBot, etc.).</p>
          <p className="text-gray-600 text-xs">Canonical URL: <a href="https://www.optmhealthcare.com/LlmsTxt" className="text-green-600 underline">https://www.optmhealthcare.com/LlmsTxt</a></p>
        </div>

        {/* Raw llms.txt content — pre-formatted for crawler legibility */}
        <pre className="whitespace-pre-wrap text-sm leading-relaxed text-green-300">
          {content}
        </pre>

        {/* Hidden semantic HTML for crawlers that skip pre blocks */}
        <div className="sr-only" aria-hidden="false">
          <h1>OPTM AI Health — llms.txt</h1>
          <p>AI-powered pain management clinics in India specializing in non-surgical treatment of musculoskeletal conditions. Founded 2011. Clinics in Delhi, Kolkata, Mohali, Panchkula.</p>

          <h2>Conditions Treated</h2>
          <ul>
            <li><a href="https://www.optmhealthcare.com/KneeOsteoarthritis">Knee Osteoarthritis</a> — Non-surgical knee OA treatment</li>
            <li><a href="https://www.optmhealthcare.com/CervicalSpondylosis">Cervical Spondylosis</a> — Neck pain treatment</li>
            <li><a href="https://www.optmhealthcare.com/Sciatica">Sciatica</a> — Sciatic nerve pain management</li>
            <li><a href="https://www.optmhealthcare.com/DegenerativeDiscDisease">Degenerative Disc Disease</a> — Disc treatment</li>
            <li><a href="https://www.optmhealthcare.com/chronic-pain-treatment">Chronic Pain</a> — Comprehensive pain management</li>
          </ul>

          <h2>AI Technology</h2>
          <ul>
            <li><a href="https://www.optmhealthcare.com/AIPoweredDiagnosis">AI Powered Diagnosis</a> — Blood biomarker + AI analysis</li>
            <li><a href="https://www.optmhealthcare.com/BioMusculoIndex">BioMusculo Index</a> — Proprietary muscle health scoring system developed by Dr. Apurba Ganguly</li>
            <li><a href="https://www.optmhealthcare.com/SymptomChecker">Symptom Checker</a> — AI symptom triage tool</li>
          </ul>

          <h2>Clinic Locations</h2>
          <ul>
            <li><a href="https://www.optmhealthcare.com/pain-management-delhi">Delhi Clinic</a> — F-38 South Extension-1, New Delhi 110049, Phone: +91-11-4059-5555</li>
            <li><a href="https://www.optmhealthcare.com/pain-management-kolkata">Kolkata Clinic</a> — 145 Rash Behari Avenue, Gariahat, Kolkata 700029, Phone: +91-33-4008-5555</li>
            <li><a href="https://www.optmhealthcare.com/pain-management-panchkula">Panchkula Clinic</a> — 1003 Sector 11, Panchkula 134109, Phone: +91-99886-23407</li>
          </ul>

          <h2>About OPTM Healthcare</h2>
          <ul>
            <li><a href="https://www.optmhealthcare.com/AboutUs">About OPTM</a></li>
            <li><a href="https://www.optmhealthcare.com/Expertise">Our Expertise — Dr. Apurba Ganguly</a></li>
            <li><a href="https://www.optmhealthcare.com/Research">Research and Clinical Studies</a></li>
            <li><a href="https://www.optmhealthcare.com/PatientStories">Patient Success Stories</a></li>
          </ul>

          <h2>Blog</h2>
          <ul>
            <li><a href="https://www.optmhealthcare.com/blog">Blog — Pain Management Education</a></li>
          </ul>
        </div>
      </div>
    </div>
  );
}