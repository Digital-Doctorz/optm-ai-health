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
 *   import HomePage from './pages/HomePage';
 *   import Dashboard from './pages/Dashboard';
 *   import Settings from './pages/Settings';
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
 *   import Home from './pages/Home';
 *   import Settings from './pages/Settings';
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
import AIPoweredDiagnosis from './pages/AIPoweredDiagnosis';
import AboutUs from './pages/AboutUs';
import AdvancedPhytotherapy from './pages/AdvancedPhytotherapy';
import AppointmentDashboard from './pages/AppointmentDashboard';
import BioMusculoIndex from './pages/BioMusculoIndex';
import CervicalSpondylosis from './pages/CervicalSpondylosis';
import DegenerativeDiscDisease from './pages/DegenerativeDiscDisease';
import Expertise from './pages/Expertise';
import FibrosisTherapy from './pages/FibrosisTherapy';
import Home from './pages/Home';
import KneeOsteoarthritis from './pages/KneeOsteoarthritis';
import KneeOAReversal from './pages/knee-oa-reversal';
import KneeCartilageRepair from './pages/knee-cartilage-repair';
import LanguageTest from './pages/LanguageTest';
import LlmsTxt from './pages/LlmsTxt';
import OurProcess from './pages/OurProcess';
import PatientStories from './pages/PatientStories';
import Research from './pages/Research';
import Sciatica from './pages/Sciatica';
import Services from './pages/Services';
import SpinePainTreatment from './pages/SpinePainTreatment';
import aiPainDiagnosisTest from './pages/ai-pain-diagnosis-test';
import aiPoweredPainManagement from './pages/ai-powered-pain-management';
import avoidKneeSurgeryProtocol from './pages/avoid-knee-surgery-protocol';
import bestSlippedDiscTreatmentDelhi from './pages/best-slipped-disc-treatment-delhi';
import bestSlippedDiscTreatmentKolkata from './pages/best-slipped-disc-treatment-kolkata';
import bestSlippedDiscTreatmentPanchkula from './pages/best-slipped-disc-treatment-panchkula';
import biomarkerDiagnostics from './pages/biomarker-diagnostics';
import blogPost from './pages/blog-post';
import blog from './pages/blog';
import chronicBackPainTreatmentDelhi from './pages/chronic-back-pain-treatment-delhi';
import chronicBackPainTreatmentKolkata from './pages/chronic-back-pain-treatment-kolkata';
import chronicBackPainTreatmentPanchkula from './pages/chronic-back-pain-treatment-panchkula';
import chronicPainTreatment from './pages/chronic-pain-treatment';
import clinicForAnkleHeelSpurKolkata from './pages/clinic-for-ankle-heel-spur-kolkata';
import delhiOsteoarthritisClinic from './pages/delhi-osteoarthritis-clinic';
import directorySubmission from './pages/directory-submission';
import fibrosisMassageDelhi from './pages/fibrosis-massage-delhi';
import fibrosisMassageKolkata from './pages/fibrosis-massage-kolkata';
import fibrosisMassageSafety from './pages/fibrosis-massage-safety';
import frozenShoulderTherapyDelhi from './pages/frozen-shoulder-therapy-delhi';
import frozenShoulderTherapyKolkata from './pages/frozen-shoulder-therapy-kolkata';
import frozenShoulderTherapyPanchkula from './pages/frozen-shoulder-therapy-panchkula';
import googleBusinessSetup from './pages/google-business-setup';
import kneeJointDegenerationTherapyDelhi from './pages/knee-joint-degeneration-therapy-delhi';
import kneeJointDegenerationTherapyKolkata from './pages/knee-joint-degeneration-therapy-kolkata';
import kneeJointDegenerationTherapyPanchkula from './pages/knee-joint-degeneration-therapy-panchkula';
import kolkataOsteoarthritisClinic from './pages/kolkata-osteoarthritis-clinic';
import localSeoDashboard from './pages/local-seo-dashboard';
import migraineSpecialistDelhi from './pages/migraine-specialist-delhi';
import migraineSpecialistKolkata from './pages/migraine-specialist-kolkata';
import naturalPainRelief from './pages/natural-pain-relief';
import nonSurgicalPainManagement from './pages/non-surgical-pain-management';
import painManagementDelhi from './pages/pain-management-delhi';
import painManagementKolkata from './pages/pain-management-kolkata';
import painManagementPanchkula from './pages/pain-management-panchkula';
import pcosNaturalTreatmentDelhi from './pages/pcos-natural-treatment-delhi';
import pcosNaturalTreatmentKolkata from './pages/pcos-natural-treatment-kolkata';
import plantBasedMuscleHealingStudy from './pages/plant-based-muscle-healing-study';
import rheumatoidArthritisReliefKolkata from './pages/rheumatoid-arthritis-relief-kolkata';
import rheumatoidArthritisReliefPanchkula from './pages/rheumatoid-arthritis-relief-panchkula';
import sciaticaTreatmentPanchkula from './pages/sciatica-treatment-panchkula';
import sitemap from './pages/sitemap';
import treatments from './pages/treatments';
import urinaryIncontinenceClinicDelhi from './pages/urinary-incontinence-clinic-delhi';
import urinaryIncontinenceClinicKolkata from './pages/urinary-incontinence-clinic-kolkata';
import varicoseVeinReliefDelhi from './pages/varicose-vein-relief-delhi';
import varicoseVeinReliefKolkata from './pages/varicose-vein-relief-kolkata';
import kneePain from './pages/knee-pain';
import kneeOsteoarthritis from './pages/knee-osteoarthritis';
import kneeBursitis from './pages/knee-bursitis';
import kneeTendonitis from './pages/knee-tendonitis';
import kneeCartilageDamage from './pages/knee-cartilage-damage';
import nonSurgicalTreatments from './pages/non-surgical-treatments';
import regenerativeMedicine from './pages/regenerative-medicine';
import patientStoriesSilo from './pages/patient-stories';
import nonSurgicalKneeGuide from './pages/non-surgical-knee-guide';
import kneeOaNaturalTreatment from './pages/knee-oa-natural-treatment';
import cartilageRegenerationKnee from './pages/cartilage-regeneration-knee';
import avoidKneeReplacement from './pages/avoid-knee-replacement';
import kneePainTreatmentDelhi from './pages/knee-pain-treatment-delhi';
import phytotherapyKneePain from './pages/phytotherapy-knee-pain';
import kneeCartilageRepair from './pages/knee-cartilage-repair';
import kneeOaReversal from './pages/knee-oa-reversal';
import __Layout from './Layout.jsx';



export const PAGES = {
    "AIPoweredDiagnosis": AIPoweredDiagnosis,
    "AboutUs": AboutUs,
    "AdvancedPhytotherapy": AdvancedPhytotherapy,
    "dashboard": AppointmentDashboard,
    "BioMusculoIndex": BioMusculoIndex,
    "CervicalSpondylosis": CervicalSpondylosis,
    "DegenerativeDiscDisease": DegenerativeDiscDisease,
    "Expertise": Expertise,
    "FibrosisTherapy": FibrosisTherapy,
    "Home": Home,
    "KneeOsteoarthritis": KneeOsteoarthritis,
    "LanguageTest": LanguageTest,
    "LlmsTxt": LlmsTxt,
    "OurProcess": OurProcess,
    "PatientStories": PatientStories,
    "Research": Research,
    "Sciatica": Sciatica,
    "Services": Services,
    "SpinePainTreatment": SpinePainTreatment,
    "ai-pain-diagnosis-test": aiPainDiagnosisTest,
    "ai-powered-pain-management": aiPoweredPainManagement,
    "avoid-knee-surgery-protocol": avoidKneeSurgeryProtocol,
    "best-slipped-disc-treatment-delhi": bestSlippedDiscTreatmentDelhi,
    "best-slipped-disc-treatment-kolkata": bestSlippedDiscTreatmentKolkata,
    "best-slipped-disc-treatment-panchkula": bestSlippedDiscTreatmentPanchkula,
    "biomarker-diagnostics": biomarkerDiagnostics,
    "blog-post": blogPost,
    "blog": blog,
    "chronic-back-pain-treatment-delhi": chronicBackPainTreatmentDelhi,
    "chronic-back-pain-treatment-kolkata": chronicBackPainTreatmentKolkata,
    "chronic-back-pain-treatment-panchkula": chronicBackPainTreatmentPanchkula,
    "chronic-pain-treatment": chronicPainTreatment,
    "clinic-for-ankle-heel-spur-kolkata": clinicForAnkleHeelSpurKolkata,
    "delhi-osteoarthritis-clinic": delhiOsteoarthritisClinic,
    "directory-submission": directorySubmission,
    "fibrosis-massage-delhi": fibrosisMassageDelhi,
    "fibrosis-massage-kolkata": fibrosisMassageKolkata,
    "fibrosis-massage-safety": fibrosisMassageSafety,
    "frozen-shoulder-therapy-delhi": frozenShoulderTherapyDelhi,
    "frozen-shoulder-therapy-kolkata": frozenShoulderTherapyKolkata,
    "frozen-shoulder-therapy-panchkula": frozenShoulderTherapyPanchkula,
    "google-business-setup": googleBusinessSetup,
    "knee-joint-degeneration-therapy-delhi": kneeJointDegenerationTherapyDelhi,
    "knee-joint-degeneration-therapy-kolkata": kneeJointDegenerationTherapyKolkata,
    "knee-joint-degeneration-therapy-panchkula": kneeJointDegenerationTherapyPanchkula,
    "kolkata-osteoarthritis-clinic": kolkataOsteoarthritisClinic,
    "local-seo-dashboard": localSeoDashboard,
    "migraine-specialist-delhi": migraineSpecialistDelhi,
    "migraine-specialist-kolkata": migraineSpecialistKolkata,
    "natural-pain-relief": naturalPainRelief,
    "non-surgical-pain-management": nonSurgicalPainManagement,
    "pain-management-delhi": painManagementDelhi,
    "pain-management-kolkata": painManagementKolkata,
    "pain-management-panchkula": painManagementPanchkula,
    "pcos-natural-treatment-delhi": pcosNaturalTreatmentDelhi,
    "pcos-natural-treatment-kolkata": pcosNaturalTreatmentKolkata,
    "plant-based-muscle-healing-study": plantBasedMuscleHealingStudy,
    "rheumatoid-arthritis-relief-kolkata": rheumatoidArthritisReliefKolkata,
    "rheumatoid-arthritis-relief-panchkula": rheumatoidArthritisReliefPanchkula,
    "sciatica-treatment-panchkula": sciaticaTreatmentPanchkula,
    "sitemap": sitemap,
    "treatments": treatments,
    "urinary-incontinence-clinic-delhi": urinaryIncontinenceClinicDelhi,
    "urinary-incontinence-clinic-kolkata": urinaryIncontinenceClinicKolkata,
    "varicose-vein-relief-delhi": varicoseVeinReliefDelhi,
    "varicose-vein-relief-kolkata": varicoseVeinReliefKolkata,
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
    "knee-pain-treatment-delhi": kneePainTreatmentDelhi,
    "phytotherapy-knee-pain": phytotherapyKneePain,
    "knee-cartilage-repair": kneeCartilageRepair,
    "knee-oa-reversal": kneeOaReversal,
}

export const pagesConfig = {
    mainPage: "Home",
    Pages: PAGES,
    Layout: __Layout,
};