const fs = require('fs');

const files = [
  'src/components/kolkata/ConditionPageLayout.jsx',
  'src/pages/AIPoweredDiagnosis.jsx',
  'src/pages/avoid-knee-replacement.jsx',
  'src/pages/avoid-knee-surgery-protocol.jsx',
  'src/pages/best-slipped-disc-treatment-delhi.jsx',
  'src/pages/BioMuscleIndex.jsx',
  'src/pages/cartilage-regeneration-knee.jsx',
  'src/pages/CervicalSpondylosis.jsx',
  'src/pages/chronic-back-pain-treatment-delhi.jsx',
  'src/pages/chronic-back-pain-treatment-kolkata.jsx',
  'src/pages/chronic-back-pain-treatment-panchkula.jsx',
  'src/pages/chronic-pain-treatment.jsx',
  'src/pages/DegenerativeDiscDisease.jsx',
  'src/pages/delhi-osteoarthritis-clinic.jsx',
  'src/pages/Delhi.jsx',
  'src/pages/fibrosis-massage-kolkata.jsx',
  'src/pages/FibrosisTherapy.jsx',
  'src/pages/frozen-shoulder-therapy-delhi.jsx',
  'src/pages/knee-bursitis.jsx',
  'src/pages/knee-cartilage-damage.jsx',
  'src/pages/knee-cartilage-repair.jsx',
  'src/pages/knee-oa-natural-treatment.jsx',
  'src/pages/knee-oa-reversal.jsx',
  'src/pages/knee-osteoarthritis.jsx',
  'src/pages/knee-pain-treatment-delhi.jsx',
  'src/pages/knee-pain.jsx',
  'src/pages/knee-tendonitis.jsx',
  'src/pages/KneeOsteoarthritis.jsx',
  'src/pages/Kolkata.jsx',
  'src/pages/natural-pain-relief.jsx',
  'src/pages/non-surgical-knee-guide.jsx',
  'src/pages/non-surgical-pain-management.jsx',
  'src/pages/pain-management-delhi.jsx',
  'src/pages/pain-management-kolkata.jsx',
  'src/pages/Panchkula.jsx',
  'src/pages/patient-stories.jsx',
  'src/pages/phytotherapy-knee-pain.jsx',
  'src/pages/regenerative-medicine.jsx',
  'src/pages/Sciatica.jsx',
  'src/pages/Services.jsx',
  'src/pages/SpinePainTreatment.jsx'
];

let updatedCount = 0;

files.forEach(f => {
  if (fs.existsSync(f)) {
    let content = fs.readFileSync(f, 'utf8');
    
    // Remove the import
    content = content.replace(/import\s+MedicalAuthorByline\s+from\s+['"].*?MedicalAuthorByline['"];?\r?\n?/g, '');
    
    // Remove the component usage
    content = content.replace(/<MedicalAuthorByline[\s\S]*?\/>/g, '');
    
    // Attempt to clean up empty Medical Disclaimer div if it exists
    content = content.replace(/\{\/\*\s*Medical Disclaimer\s*\*\/\}\s*<div[^>]*>\s*<\/div>/g, '');

    fs.writeFileSync(f, content, 'utf8');
    updatedCount++;
  }
});

console.log('Updated ' + updatedCount + ' files.');
