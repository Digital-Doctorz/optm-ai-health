import { useEffect } from 'react';

/**
 * Physician Schema Component - Medical Authority Structured Data
 * Establishes physician credentials and research authority for AI systems
 */
export default function PhysicianSchema({
  name = "Dr. Apurba Ganguly",
  credentials = "PhD Biochemistry",
  specialty = ["Pain Management", "Biochemistry", "Phytomedicine"],
  affiliation = "OPTM Healthcare",
  alumniOf = "University of Calcutta",
  awards = ["EMA Rose of Paracelsus Award"],
  publications = 120,
  yearsExperience = 45,
  profileLinks = {
    googleScholar: null,
    researchGate: null,
    pubmed: null,
    linkedin: null
  }
}) {
  useEffect(() => {
    // Clear existing physician schema
    const existingSchema = document.querySelector('script[data-physician-schema]');
    if (existingSchema) {
      existingSchema.remove();
    }

    const physicianSchema = {
      "@context": "https://schema.org",
      "@type": "Physician",
      "@id": "https://www.optmhealthcare.com/#dr-apurba-ganguly",
      "name": name,
      "honorificPrefix": "Dr.",
      "givenName": name.split(' ')[1],
      "familyName": name.split(' ')[2] || name.split(' ')[1],
      "jobTitle": `Founder & Principal Investigator`,
      "worksFor": {
        "@type": "MedicalBusiness",
        "@id": "https://www.optmhealthcare.com/#organization",
        "name": affiliation
      },
      "hasCredential": [
        {
          "@type": "EducationalOccupationalCredential",
          "credentialCategory": credentials,
          "recognizedBy": {
            "@type": "CollegeOrUniversity",
            "name": alumniOf
          }
        }
      ],
      "alumniOf": {
        "@type": "CollegeOrUniversity",
        "name": alumniOf
      },
      "medicalSpecialty": specialty.map(spec => ({
        "@type": "MedicalSpecialty",
        "name": spec
      })),
      "award": awards,
      "image": "https://media.base44.com/images/public/6894ab36c7e29d8ce11389cf/32a54df26_image.png",
      "description": `${credentials} with ${yearsExperience}+ years of research in biochemistry and phytomedicine. ${publications}+ peer-reviewed publications focused on natural pain management and muscle degeneration reversal.`,
      "knowsAbout": [
        "AI Biomarker Diagnostics",
        "Phytomolecular Therapy",
        "Muscle Age Analysis",
        "Chronic Pain Management",
        "Non-Surgical Osteoarthritis Treatment",
        "Cytokine Panel Analysis",
        "Natural Anti-Inflammatory Therapy"
      ]
    };

    // Add sameAs links for E-E-A-T
    const sameAsLinks = [];
    if (profileLinks.googleScholar) sameAsLinks.push(profileLinks.googleScholar);
    if (profileLinks.researchGate) sameAsLinks.push(profileLinks.researchGate);
    if (profileLinks.pubmed) sameAsLinks.push(profileLinks.pubmed);
    if (profileLinks.linkedin) sameAsLinks.push(profileLinks.linkedin);
    
    if (sameAsLinks.length > 0) {
      physicianSchema.sameAs = sameAsLinks;
    }

    // Insert schema
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.setAttribute('data-physician-schema', 'true');
    script.textContent = JSON.stringify(physicianSchema);
    document.head.appendChild(script);

    return () => {
      const schema = document.querySelector('script[data-physician-schema]');
      if (schema) {
        schema.remove();
      }
    };
  }, [name]);

  return null;
}

/**
 * Example Usage:
 * 
 * <PhysicianSchema
 *   name="Dr. Apurba Ganguly"
 *   credentials="PhD Biochemistry"
 *   specialty={["Pain Management", "Biochemistry", "Phytomedicine"]}
 *   affiliation="OPTM Healthcare"
 *   alumniOf="University of Calcutta"
 *   awards={["EMA Rose of Paracelsus Award", "NIH-Listed Researcher"]}
 *   publications={120}
 *   yearsExperience={45}
 *   profileLinks={{
 *     googleScholar: "https://scholar.google.com/citations?user=EXAMPLE",
 *     researchGate: "https://www.researchgate.net/profile/Apurba-Ganguly",
 *     pubmed: "https://pubmed.ncbi.nlm.nih.gov/?term=Ganguly+A",
 *     linkedin: "https://www.linkedin.com/in/apurba-ganguly"
 *   }}
 * />
 */