import { useEffect } from 'react';

/**
 * Medical Condition Schema Component
 * Generates structured data for medical condition pages with ICD-10 codes
 */
export default function MedicalConditionSchema({
  conditionName,
  icd10Code,
  description,
  symptoms = [],
  riskFactors = [],
  treatments = [],
  prevalence,
  medicalSpecialty = "Pain Management",
  possibleTreatment = []
}) {
  useEffect(() => {
    // Clear existing condition schema
    const existingSchema = document.querySelector('script[data-medical-condition]');
    if (existingSchema) {
      existingSchema.remove();
    }

    const conditionSchema = {
      "@context": "https://schema.org",
      "@type": "MedicalCondition",
      "@id": `https://www.optmhealthcare.com/#${icd10Code}`,
      "name": conditionName,
      "code": {
        "@type": "MedicalCode",
        "code": icd10Code,
        "codingSystem": "ICD-10"
      },
      "description": description,
      "alternateName": treatments.map(t => `${conditionName} ${t}`),
      "associatedAnatomy": {
        "@type": "AnatomicalStructure",
        "name": medicalSpecialty
      }
    };

    // Add symptoms if provided
    if (symptoms.length > 0) {
      conditionSchema.signOrSymptom = symptoms.map(symptom => ({
        "@type": "MedicalSignOrSymptom",
        "name": symptom
      }));
    }

    // Add risk factors if provided
    if (riskFactors.length > 0) {
      conditionSchema.riskFactor = riskFactors.map(factor => ({
        "@type": "MedicalRiskFactor",
        "name": factor
      }));
    }

    // Add possible treatments
    if (possibleTreatment.length > 0) {
      conditionSchema.possibleTreatment = possibleTreatment.map(treatment => ({
        "@type": "MedicalTherapy",
        "name": treatment.name,
        "description": treatment.description
      }));
    }

    // Add prevalence if provided
    if (prevalence) {
      conditionSchema.epidemiology = prevalence;
    }

    // Insert schema
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.setAttribute('data-medical-condition', 'true');
    script.textContent = JSON.stringify(conditionSchema);
    document.head.appendChild(script);

    return () => {
      const schema = document.querySelector('script[data-medical-condition]');
      if (schema) {
        schema.remove();
      }
    };
  }, [conditionName, icd10Code]);

  return null;
}

/**
 * Example Usage for Knee Osteoarthritis:
 * 
 * <MedicalConditionSchema
 *   conditionName="Knee Osteoarthritis"
 *   icd10Code="M17.9"
 *   description="Degenerative joint disease of the knee characterized by cartilage breakdown, synovial inflammation, and progressive pain with weight-bearing activities. Grade 1-3 knee osteoarthritis can be reversed through biomarker-driven phytomolecular therapy."
 *   symptoms={[
 *     "Knee pain with weight-bearing",
 *     "Morning stiffness lasting less than 30 minutes",
 *     "Reduced range of motion",
 *     "Crepitus (grinding sensation) with movement",
 *     "Joint swelling and warmth"
 *   ]}
 *   riskFactors={[
 *     "Age over 45 years",
 *     "Obesity (BMI > 30)",
 *     "Previous knee injury",
 *     "Repetitive stress occupations",
 *     "Genetic predisposition",
 *     "Muscle weakness (quadriceps atrophy)"
 *   ]}
 *   treatments={[
 *     "Non-Surgical Treatment",
 *     "AI Biomarker Diagnostics",
 *     "Phytomolecular Therapy"
 *   ]}
 *   prevalence="Affects 22.7% of adults over 40 in India (ICMR 2020 study)"
 *   medicalSpecialty="Orthopedics / Pain Management"
 *   possibleTreatment={[
 *     {
 *       name: "AI-Guided Phytomolecular Therapy",
 *       description: "Targeted plant-based compounds addressing biomarker-identified inflammation and muscle degeneration. Clinical evidence shows 47% pain reduction at 12 weeks in grade 1-3 OA."
 *     },
 *     {
 *       name: "Bio-Musculo Index Optimization",
 *       description: "Personalized muscle age reversal protocol using cytokine panel analysis to restore joint-supporting muscle function."
 *     },
 *     {
 *       name: "Movement RX Rehabilitation",
 *       description: "Evidence-based exercise protocols to restore joint mechanics and prevent cartilage degeneration progression."
 *     }
 *   ]}
 * />
 */