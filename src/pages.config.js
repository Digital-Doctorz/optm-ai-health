import React from 'react';
/**
 * pages.config.js - Page routing configuration
 * 
 * This file is AUTO-GENERATED. Do not add imports or modify PAGES manually.
 * Pages are auto-registered when you create files in the ./pages/ folder.
 * 
 * THE ONLY EDITABLE VALUE: mainPage
 * This controls which page is the landing page (shown when users visit the app).
 * 
 * Example file structure:
 * 
 *   const HomePage = React.lazy(() => import('./pages/HomePage'));
 *   const Dashboard = React.lazy(() => import('./pages/Dashboard'));
 *   const Settings = React.lazy(() => import('./pages/Settings'));
 *   
 *   export const PAGES = {
 *       "HomePage": HomePage,
 *       "Dashboard": Dashboard,
 *       "Settings": Settings,
 *   }
 *   
 *   export const pagesConfig = {
 *       mainPage: "HomePage",
 *       Pages: PAGES,
 *   };
 * 
 * Example with Layout (wraps all pages):
 *
 *   const Home = React.lazy(() => import('./pages/Home'));
 *   const Settings = React.lazy(() => import('./pages/Settings'));
 *   import __Layout from './Layout.jsx';
 *
 *   export const PAGES = {
 *       "Home": Home,
 *       "Settings": Settings,
 *   }
 *
 *   export const pagesConfig = {
 *       mainPage: "Home",
 *       Pages: PAGES,
 *       Layout: __Layout,
 *   };
 *
 * To change the main page from HomePage to Dashboard, use find_replace:
 *   Old: mainPage: "HomePage",
 *   New: mainPage: "Dashboard",
 *
 * The mainPage value must match a key in the PAGES object exactly.
 */
const AIPoweredDiagnosis = React.lazy(() => import('./pages/AIPoweredDiagnosis'));
const AboutUs = React.lazy(() => import('./pages/AboutUs'));
const AdvancedPhytotherapy = React.lazy(() => import('./pages/AdvancedPhytotherapy'));
const AppointmentDashboard = React.lazy(() => import('./pages/AppointmentDashboard'));
const BioMusculoIndex = React.lazy(() => import('./pages/BioMusculoIndex'));
const CervicalSpondylosis = React.lazy(() => import('./pages/CervicalSpondylosis'));
const ContactUs = React.lazy(() => import('./pages/ContactUs'));
const DegenerativeDiscDisease = React.lazy(() => import('./pages/DegenerativeDiscDisease'));
const Delhi = React.lazy(() => import('./pages/Delhi'));
const Expertise = React.lazy(() => import('./pages/Expertise'));
const FibrosisTherapy = React.lazy(() => import('./pages/FibrosisTherapy'));
const Home = React.lazy(() => import('./pages/Home'));
const KneeOsteoarthritis = React.lazy(() => import('./pages/KneeOsteoarthritis'));
const Kolkata = React.lazy(() => import('./pages/Kolkata'));
const Panchkula = React.lazy(() => import('./pages/Panchkula'));
const LanguageTest = React.lazy(() => import('./pages/LanguageTest'));
const LlmsTxt = React.lazy(() => import('./pages/LlmsTxt'));
const OurProcess = React.lazy(() => import('./pages/OurProcess'));
const PatientStories = React.lazy(() => import('./pages/PatientStories'));
const Research = React.lazy(() => import('./pages/Research'));
const Sciatica = React.lazy(() => import('./pages/Sciatica'));
const Services = React.lazy(() => import('./pages/Services'));
const SpinePainTreatment = React.lazy(() => import('./pages/SpinePainTreatment'));
const aiPainDiagnosisTest = React.lazy(() => import('./pages/ai-pain-diagnosis-test'));
const aiPoweredPainManagement = React.lazy(() => import('./pages/ai-powered-pain-management'));
const avoidKneeSurgeryProtocol = React.lazy(() => import('./pages/avoid-knee-surgery-protocol'));
const bestSlippedDiscTreatment = React.lazy(() => import('./pages/best-slipped-disc-treatment'));
const biomarkerDiagnostics = React.lazy(() => import('./pages/biomarker-diagnostics'));
const blogPost = React.lazy(() => import('./pages/blog-post'));
const blog = React.lazy(() => import('./pages/blog'));
const chronicBackPainTreatment = React.lazy(() => import('./pages/chronic-back-pain-treatment'));
const chronicPainTreatment = React.lazy(() => import('./pages/chronic-pain-treatment'));
const clinicForAnkleHeelSpur = React.lazy(() => import('./pages/clinic-for-ankle-heel-spur'));
const delhiOsteoarthritisClinic = React.lazy(() => import('./pages/osteoarthritis-clinic'));
const directorySubmission = React.lazy(() => import('./pages/directory-submission'));
const fibrosisMassage = React.lazy(() => import('./pages/fibrosis-massage'));
const fibrosisMassageSafety = React.lazy(() => import('./pages/fibrosis-massage-safety'));
const frozenShoulderTherapy = React.lazy(() => import('./pages/frozen-shoulder-therapy'));
const googleBusinessSetup = React.lazy(() => import('./pages/google-business-setup'));
const kneeJointDegenerationTherapy = React.lazy(() => import('./pages/knee-joint-degeneration-therapy'));
const kolkataOsteoarthritisClinic = React.lazy(() => import('./pages/kolkata-osteoarthritis-clinic'));
const localSeoDashboard = React.lazy(() => import('./pages/local-seo-dashboard'));
const naturalPainRelief = React.lazy(() => import('./pages/natural-pain-relief'));
const nonSurgicalPainManagement = React.lazy(() => import('./pages/non-surgical-pain-management'));
const painManagement = React.lazy(() => import('./pages/pain-management'));
const painManagementDelhi = React.lazy(() => import('./pages/pain-management-delhi'));
const painManagementKolkata = React.lazy(() => import('./pages/pain-management-kolkata'));
const painManagementPanchkula = React.lazy(() => import('./pages/pain-management-panchkula'));
const pcosNaturalTreatment = React.lazy(() => import('./pages/pcos-natural-treatment'));
const plantBasedMuscleHealingStudy = React.lazy(() => import('./pages/plant-based-muscle-healing-study'));

const sciaticaTreatment = React.lazy(() => import('./pages/sciatica-treatment'));
const sitemap = React.lazy(() => import('./pages/sitemap'));
const treatments = React.lazy(() => import('./pages/treatments'));
const urinaryIncontinenceClinic = React.lazy(() => import('./pages/urinary-incontinence-clinic'));
const varicoseVeinRelief = React.lazy(() => import('./pages/varicose-vein-relief'));
const kneePain = React.lazy(() => import('./pages/knee-pain'));
const kneeOsteoarthritis = React.lazy(() => import('./pages/knee-osteoarthritis'));
const kneeBursitis = React.lazy(() => import('./pages/knee-bursitis'));
const kneeTendonitis = React.lazy(() => import('./pages/knee-tendonitis'));
const kneeCartilageDamage = React.lazy(() => import('./pages/knee-cartilage-damage'));
const nonSurgicalTreatments = React.lazy(() => import('./pages/non-surgical-treatments'));
const regenerativeMedicine = React.lazy(() => import('./pages/regenerative-medicine'));
const patientStoriesSilo = React.lazy(() => import('./pages/patient-stories'));
const nonSurgicalKneeGuide = React.lazy(() => import('./pages/non-surgical-knee-guide'));
const kneeOaNaturalTreatment = React.lazy(() => import('./pages/knee-oa-natural-treatment'));
const cartilageRegenerationKnee = React.lazy(() => import('./pages/cartilage-regeneration-knee'));
const avoidKneeReplacement = React.lazy(() => import('./pages/avoid-knee-replacement'));
const kneePainTreatmentDelhi = React.lazy(() => import('./pages/knee-pain-treatment'));
const phytotherapyKneePain = React.lazy(() => import('./pages/phytotherapy-knee-pain'));
const kneeCartilageRepair = React.lazy(() => import('./pages/knee-cartilage-repair'));
const kneeOaReversal = React.lazy(() => import('./pages/knee-oa-reversal'));
const termsAndConditions = React.lazy(() => import('./pages/terms-and-conditions'));
const qiSpineVsOptm = React.lazy(() => import('./pages/qi-spine-vs-optm'));
const dpmcVsOptm = React.lazy(() => import('./pages/dpmc-vs-optm'));
const jivaAyurvedaVsOptm = React.lazy(() => import('./pages/jiva-ayurveda-vs-optm'));
const muscleJointConnectionOsteoarthritis = React.lazy(() => import('./pages/muscle-joint-connection-osteoarthritis'));
import __Layout from './Layout.jsx';



export const PAGES = {
    "AIPoweredDiagnosis": AIPoweredDiagnosis,
    "ai-powered-diagnosis": AIPoweredDiagnosis,
    "AboutUs": AboutUs,
    "about-us": AboutUs,
    "AdvancedPhytotherapy": AdvancedPhytotherapy,
    "advanced-phytotherapy": AdvancedPhytotherapy,
    "dashboard": AppointmentDashboard,
    "BioMusculoIndex": BioMusculoIndex,
    "bio-musculo-index": BioMusculoIndex,
    "CervicalSpondylosis": CervicalSpondylosis,
    "cervical-spondylosis": CervicalSpondylosis,
    "DegenerativeDiscDisease": DegenerativeDiscDisease,
    "degenerative-disc-disease": DegenerativeDiscDisease,
    "delhi": Delhi,
    "ContactUs": ContactUs,
    "contact-us": ContactUs,
    "Expertise": Expertise,
    "expertise": Expertise,
    "FibrosisTherapy": FibrosisTherapy,
    "fibrosis-therapy": FibrosisTherapy,
    "Home": Home,
    "kolkata": Kolkata,
    "kolkata-osteoarthritis-clinic": kolkataOsteoarthritisClinic,
    "panchkula": Panchkula,
    "LanguageTest": LanguageTest,
    "language-test": LanguageTest,
    "LlmsTxt": LlmsTxt,
    "llms-txt": LlmsTxt,
    "OurProcess": OurProcess,
    "our-process": OurProcess,
    "PatientStories": patientStoriesSilo,
    "Research": Research,
    "research": Research,
    "Sciatica": Sciatica,
    "sciatica": Sciatica,
    "Services": Services,
    "services": Services,
    "SpinePainTreatment": SpinePainTreatment,
    "spine-pain-treatment": SpinePainTreatment,
    "ai-pain-diagnosis-test": aiPainDiagnosisTest,
    "ai-powered-pain-management": aiPoweredPainManagement,
    "avoid-knee-surgery-protocol": avoidKneeSurgeryProtocol,
    "best-slipped-disc-treatment": bestSlippedDiscTreatment,
    "biomarker-diagnostics": biomarkerDiagnostics,
    "blog-post": blogPost,
    "blog": blog,
    "chronic-back-pain-treatment": chronicBackPainTreatment,
    "chronic-pain-treatment": chronicPainTreatment,
    "clinic-for-ankle-heel-spur": clinicForAnkleHeelSpur,
    "osteoarthritis-clinic": delhiOsteoarthritisClinic,
    "directory-submission": directorySubmission,
    "fibrosis-massage": fibrosisMassage,
    "fibrosis-massage-safety": fibrosisMassageSafety,
    "frozen-shoulder-therapy": frozenShoulderTherapy,
    "google-business-setup": googleBusinessSetup,
    "knee-joint-degeneration-therapy": kneeJointDegenerationTherapy,
    "local-seo-dashboard": localSeoDashboard,
    "natural-pain-relief": naturalPainRelief,
    "non-surgical-pain-management": nonSurgicalPainManagement,
    "pain-management": painManagement,
    "pain-management-delhi": painManagementDelhi,
    "pain-management-kolkata": painManagementKolkata,
    "pain-management-panchkula": painManagementPanchkula,
    "pcos-natural-treatment": pcosNaturalTreatment,
    "plant-based-muscle-healing-study": plantBasedMuscleHealingStudy,

    "sciatica-treatment": sciaticaTreatment,
    "sitemap": sitemap,
    "treatments": treatments,
    "urinary-incontinence-clinic": urinaryIncontinenceClinic,
    "varicose-vein-relief": varicoseVeinRelief,
    "knee-pain": kneePain,
    "knee-osteoarthritis": kneeOsteoarthritis,
    "knee-bursitis": kneeBursitis,
    "knee-tendonitis": kneeTendonitis,
    "knee-cartilage-damage": kneeCartilageDamage,
    "non-surgical-treatments": nonSurgicalTreatments,
    "regenerative-medicine": regenerativeMedicine,
    "patient-stories": patientStoriesSilo,
    "non-surgical-knee-guide": nonSurgicalKneeGuide,
    "knee-oa-natural-treatment": kneeOaNaturalTreatment,
    "cartilage-regeneration-knee": cartilageRegenerationKnee,
    "avoid-knee-replacement": avoidKneeReplacement,
    "knee-pain-treatment": kneePainTreatmentDelhi,
    "phytotherapy-knee-pain": phytotherapyKneePain,
    "knee-cartilage-repair": kneeCartilageRepair,
    "knee-oa-reversal": kneeOaReversal,
    "terms-and-conditions": termsAndConditions,
    "qi-spine-vs-optm": qiSpineVsOptm,
    "dpmc-vs-optm": dpmcVsOptm,
    "jiva-ayurveda-vs-optm": jivaAyurvedaVsOptm,
    "muscle-joint-connection-osteoarthritis": muscleJointConnectionOsteoarthritis,
}

export const pagesConfig = {
    mainPage: "Home",
    Pages: PAGES,
    Layout: __Layout,
};