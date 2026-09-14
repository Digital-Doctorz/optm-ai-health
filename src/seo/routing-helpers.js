export const routeMap = {
  kolkata: {
    "slipped-disc": "/best-slipped-disc-treatment-kolkata",
    "back-pain": "/chronic-back-pain-treatment-kolkata",
    "osteoarthritis": "/kolkata-osteoarthritis-clinic",
    "knee-joint": "/knee-joint-degeneration-therapy-kolkata",
    "frozen-shoulder": "/frozen-shoulder-therapy-kolkata",
    "fibrosis": "/fibrosis-massage-kolkata",
    "pcos": "/pcos-natural-treatment-kolkata",
    "incontinence": "/urinary-incontinence-clinic-kolkata",
    "varicose": "/varicose-vein-relief-kolkata",
    "ankle-heel-spur": "/clinic-for-ankle-heel-spur-kolkata",
    "sciatica": "/sciatica-treatment-kolkata",
  },
  panchkula: {
    "slipped-disc": "/best-slipped-disc-treatment-panchkula",
    "back-pain": "/chronic-back-pain-treatment-panchkula",
    "osteoarthritis": "/delhi-osteoarthritis-clinic",
    "knee-joint": "/knee-joint-degeneration-therapy-panchkula",
    "frozen-shoulder": "/frozen-shoulder-therapy-panchkula",
    "sciatica": "/sciatica-treatment-panchkula",
    "ankle-heel-spur": "/clinic-for-ankle-heel-spur-panchkula",
    "fibrosis": "/fibrosis-massage-panchkula",
    "pcos": "/pcos-natural-treatment-panchkula",
    "incontinence": "/urinary-incontinence-clinic-panchkula",
    "varicose": "/varicose-vein-relief-panchkula",
  },
  delhi: {
    "slipped-disc": "/best-slipped-disc-treatment-delhi",
    "back-pain": "/chronic-back-pain-treatment-delhi",
    "osteoarthritis": "/delhi-osteoarthritis-clinic",
    "knee-joint": "/knee-joint-degeneration-therapy-delhi",
    "frozen-shoulder": "/frozen-shoulder-therapy-delhi",
    "fibrosis": "/fibrosis-massage-delhi",
    "pcos": "/pcos-natural-treatment-delhi",
    "incontinence": "/urinary-incontinence-clinic-delhi",
    "varicose": "/varicose-vein-relief-delhi",
    "ankle-heel-spur": "/clinic-for-ankle-heel-spur-delhi",
    "sciatica": "/sciatica",
  }
};

export const getRoute = (basePath, city) => {
  const normalizedCity = city?.toLowerCase() || 'delhi';
  return routeMap[normalizedCity]?.[basePath] || routeMap["delhi"][basePath] || "/";
};
