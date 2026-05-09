import React, { useState } from 'react';
import { AlertTriangle, ArrowRight, Calendar, CheckCircle2, Stethoscope } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { base44 } from '@/api/base44Client';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import AppointmentModal from '@/components/AppointmentModal';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import { useLanguage } from '@/components/hooks/useLanguage';

export default function SymptomChecker() {
  const { t } = useLanguage();
  const [symptoms, setSymptoms] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [results, setResults] = useState(null);
  const [showBooking, setShowBooking] = useState(false);
  const [error, setError] = useState(null);

  const handleAnalyze = async () => {
    if (!symptoms.trim()) {
      setError('Please describe your symptoms');
      return;
    }

    setAnalyzing(true);
    setError(null);
    setResults(null);

    try {
      const response = await base44.integrations.Core.InvokeLLM({
        prompt: `As a medical information assistant, analyze these symptoms and provide structured information:

Symptoms: ${symptoms}

Provide a JSON response with this structure:
{
  "potential_conditions": [
    {
      "condition": "Condition Name",
      "confidence": "high/medium/low",
      "description": "Brief explanation",
      "optm_page": "page-slug or null if not applicable"
    }
  ],
  "diagnostic_methods": [
    {
      "method": "Diagnostic Method Name",
      "description": "Brief explanation",
      "relevance": "Why this helps"
    }
  ],
  "urgency_level": "routine/urgent/emergency",
  "recommended_action": "Clear next step recommendation"
}

CRITICAL: Only suggest these OPTM-treatable conditions if symptoms match:
- Knee Osteoarthritis (optm_page: "KneeOsteoarthritis")
- Chronic Back Pain (optm_page: "chronic-back-pain-treatment-delhi")
- Frozen Shoulder (optm_page: "frozen-shoulder-therapy-delhi")
- Sciatica (optm_page: "Sciatica")
- Cervical Spondylosis (optm_page: "CervicalSpondylosis")
- Rheumatoid Arthritis (optm_page: "rheumatoid-arthritis-relief-kolkata")

For other conditions, set optm_page to null and recommend appropriate specialist consultation.

Focus on musculoskeletal and chronic pain conditions. Be conservative with confidence levels.`,
        response_json_schema: {
          type: "object",
          properties: {
            potential_conditions: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  condition: { type: "string" },
                  confidence: { type: "string" },
                  description: { type: "string" },
                  optm_page: { type: ["string", "null"] }
                }
              }
            },
            diagnostic_methods: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  method: { type: "string" },
                  description: { type: "string" },
                  relevance: { type: "string" }
                }
              }
            },
            urgency_level: { type: "string" },
            recommended_action: { type: "string" }
          }
        }
      });

      setResults(response);
    } catch (err) {
      setError('Unable to analyze symptoms. Please try again or contact us directly.');
      console.error('Symptom analysis error:', err);
    } finally {
      setAnalyzing(false);
    }
  };

  const getUrgencyColor = (level) => {
    switch (level) {
      case 'emergency': return 'bg-red-100 text-red-800 border-red-300';
      case 'urgent': return 'bg-orange-100 text-orange-800 border-orange-300';
      default: return 'bg-blue-100 text-blue-800 border-blue-300';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-12">
      <BreadcrumbSchema 
        breadcrumbs={[
          { name: "Health Tools", url: "/treatments" },
          { name: "AI Symptom Checker", url: "/SymptomChecker" }
        ]}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Critical YMYL Disclaimer Banner */}
        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-8 rounded-r-lg">
          <div className="flex items-start">
            <AlertTriangle className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-0.5" />
            <div className="ml-3">
              <h3 className="text-sm font-bold text-yellow-900 mb-1">Medical Disclaimer - Not a Diagnosis Tool</h3>
              <p className="text-sm text-yellow-800">
                This AI symptom checker provides <strong>general health information only</strong> and is NOT a substitute for professional medical diagnosis or treatment. It cannot detect emergencies, rare conditions, or provide personalized medical advice. Always consult a licensed physician for proper evaluation.
              </p>
            </div>
          </div>
        </div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full mb-4">
            <Stethoscope className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            AI Symptom Checker
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Describe your symptoms, and our AI will suggest potential conditions and diagnostic approaches. This is an educational tool to help you prepare for your medical consultation.
          </p>
        </motion.div>

        {/* Input Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-xl shadow-lg p-6 mb-8"
        >
          <label htmlFor="symptom-input" className="block text-sm font-semibold text-gray-700 mb-2">
            Describe Your Symptoms
          </label>
          <Textarea
            id="symptom-input"
            name="symptoms"
            value={symptoms}
            onChange={(e) => setSymptoms(e.target.value)}
            placeholder="Example: I have been experiencing pain in my right knee for 3 months. The pain is worse when climbing stairs or sitting for long periods. Sometimes the knee feels stiff in the morning..."
            className="min-h-[150px] text-base"
            disabled={analyzing}
          />
          <p className="text-xs text-gray-500 mt-2 mb-4">
            Be specific: location, duration, when it worsens, any triggers, associated symptoms
          </p>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4">
              {typeof error === 'string' ? error : error?.message || 'An unexpected error occurred'}
            </div>
          )}

          <Button
            onClick={handleAnalyze}
            disabled={analyzing || !symptoms.trim()}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
          >
            {analyzing ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2" />
                Analyzing Symptoms...
              </>
            ) : (
              <>
                Analyze My Symptoms
                <ArrowRight className="w-5 h-5 ml-2" />
              </>
            )}
          </Button>
        </motion.div>

        {/* Results Section */}
        <AnimatePresence>
          {results && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              {/* Urgency Level */}
              <div className={`border rounded-lg p-4 ${getUrgencyColor(results.urgency_level)}`}>
                <h3 className="font-bold text-lg mb-2">Urgency Assessment</h3>
                <p className="font-semibold mb-1 capitalize">{results.urgency_level} Consultation Recommended</p>
                <p className="text-sm">{results.recommended_action}</p>
              </div>

              {/* Potential Conditions */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                  <CheckCircle2 className="w-6 h-6 text-green-600 mr-2" />
                  Potential Conditions to Discuss with Your Doctor
                </h3>
                <div className="space-y-4">
                  {results.potential_conditions?.map((condition, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition-colors">
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-bold text-gray-900">{condition.condition}</h4>
                        <span className={`text-xs font-semibold px-2 py-1 rounded ${
                          condition.confidence === 'high' ? 'bg-green-100 text-green-700' :
                          condition.confidence === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-gray-100 text-gray-700'
                        }`}>
                          {condition.confidence} match
                        </span>
                      </div>
                      <p className="text-sm text-gray-700 mb-3">{condition.description}</p>
                      {condition.optm_page && (
                        <Link
                          to={createPageUrl(condition.optm_page)}
                          className="inline-flex items-center text-sm font-semibold text-blue-600 hover:text-blue-700"
                        >
                          Learn about OPTM's treatment approach
                          <ArrowRight className="w-4 h-4 ml-1" />
                        </Link>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Diagnostic Methods */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                  <Stethoscope className="w-6 h-6 text-purple-600 mr-2" />
                  Recommended Diagnostic Approaches
                </h3>
                <div className="space-y-3">
                  {results.diagnostic_methods?.map((method, index) => (
                    <div key={index} className="bg-purple-50 rounded-lg p-4">
                      <h4 className="font-bold text-gray-900 mb-1">{method.method}</h4>
                      <p className="text-sm text-gray-700 mb-2">{method.description}</p>
                      <p className="text-xs text-purple-700 font-medium">Why it helps: {method.relevance}</p>
                    </div>
                  ))}
                </div>

                {/* AI Biomarker CTA */}
                <div className="mt-6 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-6 text-white">
                  <h4 className="font-bold text-lg mb-2">OPTM's Advanced AI Biomarker Testing</h4>
                  <p className="text-sm mb-4 text-blue-50">
                    Our AI analyzes 40+ biomarkers from a simple blood test to identify pain sources that traditional MRI often misses. Get cellular-level insights in your ₹990 comprehensive assessment.
                  </p>
                  <Link
                    to={createPageUrl('AIPoweredDiagnosis')}
                    className="inline-flex items-center bg-white text-blue-600 font-semibold px-4 py-2 rounded-lg hover:bg-blue-50 transition-colors"
                  >
                    Learn About Our AI Diagnostics
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </div>
              </div>

              {/* Book Consultation CTA */}
              <div className="bg-green-50 border border-green-200 rounded-xl p-6 text-center">
                <Calendar className="w-12 h-12 text-green-600 mx-auto mb-3" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">Ready for Professional Evaluation?</h3>
                <p className="text-gray-700 mb-4 max-w-xl mx-auto">
                  Book your ₹990 comprehensive assessment at any OPTM clinic. Includes AI biomarker testing, consultation with pain specialists, and personalized treatment plan.
                </p>
                <Button
                  onClick={() => setShowBooking(true)}
                  className="bg-green-600 hover:bg-green-700 text-white px-8 py-3"
                >
                  Book Your Assessment
                </Button>
              </div>

              {/* Final Disclaimer */}
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-center">
                <p className="text-sm text-red-800 font-semibold mb-1">
                  🚨 Seek Immediate Medical Care If:
                </p>
                <p className="text-xs text-red-700">
                  Severe pain, inability to move, signs of infection (fever, warmth, redness), acute trauma, chest pain, difficulty breathing, loss of consciousness, or any emergency symptoms.
                </p>
                <p className="text-xs text-red-600 mt-2 font-bold">
                  Call emergency services immediately for life-threatening symptoms.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* How It Works Section */}
        {!results && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-xl shadow-lg p-6 mt-8"
          >
            <h3 className="text-xl font-bold text-gray-900 mb-4">How This Tool Works</h3>
            <div className="space-y-3 text-sm text-gray-700">
              <div className="flex items-start">
                <div className="bg-blue-100 rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mt-0.5 mr-3">
                  <span className="text-blue-600 font-bold text-xs">1</span>
                </div>
                <p><strong>Symptom Analysis:</strong> AI evaluates your description against medical knowledge bases and symptom patterns.</p>
              </div>
              <div className="flex items-start">
                <div className="bg-blue-100 rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mt-0.5 mr-3">
                  <span className="text-blue-600 font-bold text-xs">2</span>
                </div>
                <p><strong>Condition Matching:</strong> Suggests possible conditions based on symptom overlap, NOT a definitive diagnosis.</p>
              </div>
              <div className="flex items-start">
                <div className="bg-blue-100 rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mt-0.5 mr-3">
                  <span className="text-blue-600 font-bold text-xs">3</span>
                </div>
                <p><strong>Diagnostic Guidance:</strong> Recommends tests/evaluations your doctor might consider.</p>
              </div>
              <div className="flex items-start">
                <div className="bg-blue-100 rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mt-0.5 mr-3">
                  <span className="text-blue-600 font-bold text-xs">4</span>
                </div>
                <p><strong>Educational Resource:</strong> Use this information to have informed conversations with healthcare providers.</p>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-gray-200">
              <h4 className="font-bold text-gray-900 mb-2">Limitations of This Tool</h4>
              <ul className="text-xs text-gray-600 space-y-1 list-disc list-inside">
                <li>Cannot diagnose rare or complex conditions requiring specialized testing</li>
                <li>Does not replace physical examination or imaging studies</li>
                <li>May not detect emergencies or rapidly progressing conditions</li>
                <li>Should not be used for self-diagnosis or treatment decisions</li>
                <li>Results depend on accuracy of symptom description provided</li>
              </ul>
            </div>
          </motion.div>
        )}
      </div>

      <AppointmentModal
        isOpen={showBooking}
        onClose={() => setShowBooking(false)}
      />
    </div>
  );
}