import React from 'react';
import { AlertTriangle, Phone, ShieldAlert, Clock } from 'lucide-react';

/**
 * Medical Safety Disclaimer - YMYL Compliance Component
 * Critical safety information, emergency contacts, and scope limitations
 */
export default function MedicalSafetyDisclaimer({ 
  condition = "chronic pain",
  emergencySymptoms = [
    "Sudden inability to bear weight or severe trauma",
    "Signs of infection (fever, redness, warmth, swelling with red streaks)",
    "Sudden onset severe pain with numbness or tingling",
    "Loss of bladder or bowel control (immediate emergency)"
  ],
  surgeryIndications = [
    "Grade 4 osteoarthritis with severe structural deformity",
    "Complete ligament tears requiring reconstruction",
    "Acute fractures or dislocations",
    "Severe nerve compression with progressive neurological deficits"
  ],
  contraindications = [
    "Active pregnancy (first trimester - consult required)",
    "Blood thinning medications (warfarin, clopidogrel - disclosure mandatory)",
    "Severe uncontrolled diabetes (HbA1c > 9% - pre-treatment stabilization needed)",
    "Active cancer or immunosuppressive therapy"
  ]
}) {
  // Ensure all props are arrays to prevent .map errors
  const safeEmergencySymptoms = Array.isArray(emergencySymptoms) ? emergencySymptoms : [];
  const safeSurgeryIndications = Array.isArray(surgeryIndications) ? surgeryIndications : [];
  const safeContraindications = Array.isArray(contraindications) ? contraindications : [];

  return (
    <div className="space-y-6 my-12">
      {/* Emergency Red Flags - Highest Priority */}
      <div className="bg-red-50 border-2 border-red-200 rounded-xl p-6">
        <div className="flex items-start mb-4">
          <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
            <AlertTriangle className="w-6 h-6 text-red-600" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-red-900 mb-2">
              Seek Immediate Medical Care If:
            </h3>
            <p className="text-sm text-red-700 mb-3">
              These are emergency symptoms requiring urgent hospital evaluation. Do NOT delay.
            </p>
          </div>
        </div>

        <ul className="space-y-2 ml-16">
          {safeEmergencySymptoms.map((symptom, index) => (
            <li key={index} className="flex items-start text-red-900">
              <span className="inline-block w-2 h-2 bg-red-500 rounded-full mr-3 mt-2 flex-shrink-0"></span>
              <span className="font-medium">{symptom}</span>
            </li>
          ))}
        </ul>

        <div className="mt-4 pt-4 border-t border-red-200 flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center text-red-900 font-bold">
            <Phone className="w-5 h-5 mr-2" />
            <span>Emergency: Call 112 (India) or go to nearest ER</span>
          </div>
          <div className="flex items-center text-sm text-red-700">
            <Clock className="w-4 h-4 mr-2" />
            <span>For life-threatening emergencies, do not wait for appointment</span>
          </div>
        </div>
      </div>

      {/* When Surgery May Be Necessary */}
      <div className="bg-amber-50 border-2 border-amber-200 rounded-xl p-6">
        <div className="flex items-start mb-4">
          <ShieldAlert className="w-6 h-6 text-amber-600 mr-3 mt-1 flex-shrink-0" />
          <div>
            <h3 className="text-xl font-bold text-amber-900 mb-2">
              When Surgery May Be Necessary
            </h3>
            <p className="text-sm text-amber-700 mb-3">
              OPTM Healthcare specializes in non-surgical alternatives. However, certain conditions may require surgical intervention. We provide honest assessment and appropriate referrals when needed.
            </p>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 border border-amber-200">
          <p className="text-sm font-semibold text-gray-700 mb-3">
            Conditions that typically require surgical consultation:
          </p>
          <ul className="space-y-2">
            {safeSurgeryIndications.map((indication, index) => (
              <li key={index} className="flex items-start text-gray-700">
                <span className="inline-block w-1.5 h-1.5 bg-amber-500 rounded-full mr-3 mt-2 flex-shrink-0"></span>
                <span className="text-sm">{indication}</span>
              </li>
            ))}
          </ul>
        </div>

        <p className="text-xs text-amber-700 mt-4 italic">
          Note: We provide second opinions and work collaboratively with orthopedic surgeons when appropriate. Patient safety is our primary concern.
        </p>
      </div>

      {/* Treatment Contraindications & Precautions */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
        <h3 className="text-lg font-bold text-blue-900 mb-3">
          Important Medical Disclosures Required
        </h3>
        <p className="text-sm text-blue-700 mb-4">
          You must inform our medical team during consultation if you have any of the following:
        </p>

        <div className="bg-white rounded-lg p-4 border border-blue-200">
          <ul className="space-y-2">
            {safeContraindications.map((item, index) => (
              <li key={index} className="flex items-start text-gray-700">
                <span className="inline-block w-1.5 h-1.5 bg-blue-500 rounded-full mr-3 mt-2 flex-shrink-0"></span>
                <span className="text-sm">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-4 bg-blue-100 rounded-lg p-3">
          <p className="text-xs text-blue-800">
            <strong>Medication Interaction Notice:</strong> Natural phytotherapy compounds can interact with certain medications. Full medication disclosure (including supplements and over-the-counter drugs) is mandatory during initial assessment. Bring current medication list to your consultation.
          </p>
        </div>
      </div>

      {/* Regulatory & Scope Statement */}
      <div className="bg-gray-50 border border-gray-200 rounded-xl p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-3">
          Treatment Classification & Scope
        </h3>
        <div className="space-y-3 text-sm text-gray-700">
          <p>
            <strong>Regulatory Status:</strong> OPTM Healthcare treatments are classified as Alternative Medicine under Ministry of AYUSH (Ayurveda, Yoga & Naturopathy, Unani, Siddha and Homoeopathy) guidelines, Government of India.
          </p>
          <p>
            <strong>Scope of Practice:</strong> We specialize in chronic musculoskeletal pain conditions (grade 1-3 osteoarthritis, degenerative disc disease, soft tissue injuries). We do not treat acute trauma, fractures, infections, or conditions requiring immediate surgical intervention.
          </p>
          <p>
            <strong>Evidence Standards:</strong> Treatment protocols are based on peer-reviewed phytomedicine research, biochemistry studies, and internal clinical data (n=1000+ patients, 2019-2025). Individual results may vary based on condition severity, compliance, and biological factors.
          </p>
          <p>
            <strong>Patient Rights:</strong> You have the right to request copies of all medical records, biomarker test results, and treatment plans. You may discontinue treatment at any time without penalty.
          </p>
        </div>

        <div className="mt-4 pt-4 border-t border-gray-300 flex items-center justify-between flex-wrap gap-3">
          <div className="text-xs text-gray-600">
            Recognised by the Ministry of AYUSH | EMA Rose of Paracelsus Award Recipient
          </div>
          <div className="text-xs text-gray-600">
            For clinic credentials: <a href="/expertise" className="text-blue-600 hover:underline">View Medical Team</a>
          </div>
        </div>
      </div>
    </div>
  );
}