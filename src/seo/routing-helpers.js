export const routeMap = {
  kolkata: {
    "slipped-disc": "/best-slipped-disc-treatment",
    "back-pain": "/chronic-back-pain-treatment",
    "osteoarthritis": "/osteoarthritis-clinic",
    "knee-joint": "/knee-joint-degeneration-therapy",
    "frozen-shoulder": "/frozen-shoulder-therapy",
    "fibrosis": "/fibrosis-massage",
    "pcos": "/pcos-natural-treatment",
    "incontinence": "/urinary-incontinence-clinic",
    "varicose": "/varicose-vein-relief",
    "ankle-heel-spur": "/clinic-for-ankle-heel-spur",
    "sciatica": "/sciatica-treatment",
  },
  panchkula: {
    "slipped-disc": "/best-slipped-disc-treatment",
    "back-pain": "/chronic-back-pain-treatment",
    "osteoarthritis": "/osteoarthritis-clinic",
    "knee-joint": "/knee-joint-degeneration-therapy",
    "frozen-shoulder": "/frozen-shoulder-therapy",
    "sciatica": "/sciatica-treatment",
    "ankle-heel-spur": "/clinic-for-ankle-heel-spur",
    "fibrosis": "/fibrosis-massage",
    "pcos": "/pcos-natural-treatment",
    "incontinence": "/urinary-incontinence-clinic",
    "varicose": "/varicose-vein-relief",
  },
  delhi: {
    "slipped-disc": "/best-slipped-disc-treatment",
    "back-pain": "/chronic-back-pain-treatment",
    "osteoarthritis": "/osteoarthritis-clinic",
    "knee-joint": "/knee-joint-degeneration-therapy",
    "frozen-shoulder": "/frozen-shoulder-therapy",
    "fibrosis": "/fibrosis-massage",
    "pcos": "/pcos-natural-treatment",
    "incontinence": "/urinary-incontinence-clinic",
    "varicose": "/varicose-vein-relief",
    "ankle-heel-spur": "/clinic-for-ankle-heel-spur",
    "sciatica": "/sciatica-treatment",
  }
};

export const getRoute = (basePath, city) => {
  const normalizedCity = city?.toLowerCase() || 'delhi';
  return routeMap[normalizedCity]?.[basePath] || routeMap["delhi"][basePath] || "/";
};
