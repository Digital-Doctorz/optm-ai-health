/**
 * llms.txt endpoint — https://llmstxt.org/
 * Standards-compliant format for AI crawlers (FastAEOCheck, LLM assistants, etc.)
 */

Deno.serve(async (_req) => {
  const lastUpdated = new Date().toISOString().split('T')[0];

  const llmsTxt = `# OPTM Healthcare

India's leading non-surgical pain management clinics in Kolkata, Delhi & Panchkula. AI-powered diagnosis, advanced phytotherapy. 94–97% success rate. Book ₹990 assessment. Call +91-95559-55595.

Single-page site.

## Main Pages

- [Home](https://optmhealthcare.com/)
- [Non-Surgical Pain Management](https://optmhealthcare.com)

## Conditions Treated

- [Knee Osteoarthritis](https://optmhealthcare.com/knee-osteoarthritis)
- [Degenerative Disc Disease](https://optmhealthcare.com/degenerative-disc-disease)
- [Cervical Spondylosis](https://optmhealthcare.com/cervical-spondylosis)
- [Sciatica](https://optmhealthcare.com/sciatica)
- [Chronic Back Pain – Delhi](https://optmhealthcare.com/chronic-back-pain-treatment-delhi)
- [Chronic Back Pain – Kolkata](https://optmhealthcare.com/chronic-back-pain-treatment-kolkata)
- [Chronic Back Pain – Panchkula](https://optmhealthcare.com/chronic-back-pain-treatment-panchkula)

## Our Science

- [AI-Powered Diagnosis](https://optmhealthcare.com/ai-powered-diagnosis)
- [Advanced Phytotherapy](https://optmhealthcare.com/advanced-phytotherapy)
- [Bio-Musculo Index](https://optmhealthcare.com/bio-musculo-index)

## Clinic Locations

- [Pain Management Delhi – South Extension](https://optmhealthcare.com/pain-management-delhi)
- [Pain Management Kolkata – Gariahat](https://optmhealthcare.com/pain-management-kolkata)
- [Pain Management Panchkula – Sector 11](https://optmhealthcare.com/pain-management-panchkula)

## About & Trust

- [Our Process](https://optmhealthcare.com/our-process)
- [Patient Stories](https://optmhealthcare.com/patient-stories)
- [Our Expertise](https://optmhealthcare.com/expertise)
- [About Us](https://optmhealthcare.com/about-us)
- [Blog](https://optmhealthcare.com/blog)

## Topics Covered

OPTM Healthcare covers topics including: pain management, non-surgical pain, phytotherapy, non surgical pain treatment, knee pain specialist, pain management india, chronic pain clinic, ai pain diagnosis, pain management delhi, pain management kolkata, pain management panchkula, optm healthcare, diagnosis advanced, ai-powered diagnosis, advanced phytotherapy.

## Technical Details

- Primary language: en
- Structured data: MedicalSpecialty, PostalAddress, GeoCoordinates, OpeningHoursSpecification, ImageObject, Physician, AggregateRating, Organization
- Website: https://optmhealthcare.com
- Founder: Dr. Apurba Ganguly, PhD Biochemistry — EMA Rose of Paracelsus Award recipient
- Regulatory: Ministry of AYUSH Accredited

## Medical Disclaimer

This content is for educational purposes only and does not constitute medical advice. Treatment outcomes vary. All patients require a comprehensive assessment and consultation before commencing any protocol. In emergencies, seek immediate medical attention.

---

This llms.txt was last updated ${lastUpdated}.
For more information about llms.txt, see https://llmstxt.org/.
`;

  return new Response(llmsTxt, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=86400',
    },
  });
});