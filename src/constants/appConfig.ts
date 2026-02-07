export const APP_CONFIG = {
  appName: 'TrainAI',
  appVersion: '1.0.0',
  aiModelVersion: '1.0.0',
  storageKey: 'trainai_onboarding',
  storageVersion: 2, // v2 = encrypted
  onboardingVersion: '1.0.0',

  // Placeholder contact details (replace before launch)
  companyName: '[Company Name]',
  contactEmail: '[legal@trainai.app]',
  dpoEmail: '[dpo@trainai.app]',

  // Insurance status
  insuranceStatus: 'PENDING' as const,
  insuranceNote:
    '[Company Name] is in the process of obtaining professional liability insurance. Policy details will be updated here once secured.',

  // AI training data ranges
  aiTrainingData: {
    ageRange: { min: 18, max: 65 },
    heightRange: { min: "5'0\"", max: "6'8\"", metricMin: '152cm', metricMax: '203cm' },
    underrepresentedPopulations: [
      'Adults over 65',
      'Adults under 18',
      'Individuals shorter than 5\'0" (152cm)',
      'Individuals taller than 6\'8" (203cm)',
    ],
  },

  // EU AI Act conformity (Phase 3)
  euAiAct: {
    riskCategory: 'limited' as const, // fitness ≠ high-risk per Annex III
    conformityAssessmentDate: null as string | null,
    technicalDocumentationUrl: null as string | null,
  },
} as const;
