import type { Jurisdiction } from '../context/onboardingTypes';
import { APP_CONFIG } from '../constants/appConfig';

export interface WaiverSection {
  id: string;
  title: string;
  content: string;
  jurisdictions: Jurisdiction[] | 'ALL';
}

const allWaiverSections: WaiverSection[] = [
  {
    id: 'voluntary-participation',
    title: '1. Voluntary Participation & Assumption of Risk',
    jurisdictions: 'ALL',
    content: `I voluntarily choose to participate in the exercise and fitness activities recommended by ${APP_CONFIG.appName}. I understand that physical activity involves inherent risks, including but not limited to:

• Muscle strain, sprains, and tears
• Joint injury or aggravation of existing joint conditions
• Cardiovascular events including heart attack or stroke
• Aggravation of pre-existing medical conditions
• Falls, fractures, or other physical injuries
• Delayed onset muscle soreness (DOMS)

I acknowledge that these risks exist regardless of the care and precautions taken by ${APP_CONFIG.appName}, and I voluntarily assume all such risks.`,
  },
  {
    id: 'ai-content-disclaimer',
    title: '2. AI-Generated Content Disclaimer',
    jurisdictions: 'ALL',
    content: `I understand and acknowledge that:

• ${APP_CONFIG.appName} uses artificial intelligence to generate personalised training plans
• The AI is NOT a licensed medical professional, physiotherapist, or certified personal trainer
• AI recommendations are generated based on the data I provide and the AI's training data
• The AI's training data covers ages ${APP_CONFIG.aiTrainingData.ageRange.min}-${APP_CONFIG.aiTrainingData.ageRange.max} and heights ${APP_CONFIG.aiTrainingData.heightRange.min}-${APP_CONFIG.aiTrainingData.heightRange.max}
• Recommendations may be less accurate for individuals outside these ranges
• AI recommendations should NOT be considered medical advice
• I should always consult a qualified healthcare provider before beginning any exercise programme

${APP_CONFIG.appName} is NOT a medical device. It has not been evaluated by the FDA or any regulatory body. It is not intended to diagnose, treat, cure, or prevent any disease or medical condition.`,
  },
  {
    id: 'medical-clearance',
    title: '3. Medical Clearance Acknowledgment',
    jurisdictions: 'ALL',
    content: `I confirm that:

• I have consulted with, or will consult with, a qualified healthcare provider before beginning any new exercise programme
• If I answered "Yes" to any health screening questions (PAR-Q Q1-Q6), I have obtained or will obtain specific medical clearance for physical activity
• I will inform my healthcare provider about the nature of AI-generated fitness recommendations
• I will immediately stop exercising and seek medical attention if I experience any unusual symptoms`,
  },
  {
    id: 'release-of-liability',
    title: '4. Release of Liability & Indemnification',
    jurisdictions: 'ALL',
    content: `To the fullest extent permitted by applicable law, I release, discharge, and hold harmless ${APP_CONFIG.companyName}, its officers, directors, employees, agents, affiliates, and licensors from any and all claims, demands, damages, costs, expenses, and causes of action arising out of or related to:

• My use of ${APP_CONFIG.appName} and its AI-generated recommendations
• Any injuries, damages, or adverse health outcomes resulting from following such recommendations
• My failure to obtain appropriate medical clearance
• My failure to accurately report my health conditions, injuries, or limitations`,
  },
  {
    id: 'limitation-of-liability',
    title: '5. Limitation of Liability',
    jurisdictions: 'ALL',
    content: `To the maximum extent permitted by applicable law:

• ${APP_CONFIG.companyName}'s total liability shall not exceed the amount you paid for the app in the 12 months preceding the claim
• ${APP_CONFIG.companyName} shall not be liable for any indirect, incidental, special, consequential, or punitive damages
• ${APP_CONFIG.companyName} shall not be liable for any loss of data, loss of profits, or business interruption

These limitations apply regardless of the theory of liability (contract, tort, negligence, strict liability, or otherwise).`,
  },
  {
    id: 'severability',
    title: '6. Severability',
    jurisdictions: 'ALL',
    content: `If any provision of this waiver is found to be unenforceable or invalid by a court of competent jurisdiction, the remaining provisions shall remain in full force and effect. The unenforceable provision shall be modified to the minimum extent necessary to make it enforceable while preserving the parties' original intent.`,
  },
  {
    id: 'data-usage-summary',
    title: '7. Data Usage Summary',
    jurisdictions: 'ALL',
    content: `By signing this waiver, I confirm that I have read and understood the Privacy Notice presented earlier in this onboarding process. I understand how my personal data, including health data, will be collected, stored, and processed.

For full details on data processing, please refer to the Privacy Notice.`,
  },
  {
    id: 'insurance',
    title: '8. Professional Liability Insurance',
    jurisdictions: 'ALL',
    content: APP_CONFIG.insuranceNote,
  },
  {
    id: 'electronic-signature',
    title: '9. Electronic Signature',
    jurisdictions: 'ALL',
    content: `By typing my name below and checking the acceptance box, I acknowledge that this constitutes my legal electronic signature, equivalent to a handwritten signature, and that I have read, understood, and agree to all terms in this Waiver & Release.

I confirm that I am at least 18 years of age and legally competent to enter into this agreement.`,
  },

  // --- UK-specific sections ---
  {
    id: 'ucta-notice',
    title: 'UK: Unfair Contract Terms Act 1977 Notice',
    jurisdictions: ['UK'],
    content: `In accordance with the Unfair Contract Terms Act 1977 (UCTA):

**Nothing in this waiver excludes or limits liability for:**
• Death or personal injury caused by negligence (Section 2(1) UCTA)
• Fraud or fraudulent misrepresentation

The limitation and exclusion clauses in this waiver are subject to the reasonableness test under Section 11 of UCTA. Any term that does not satisfy the requirement of reasonableness shall be void to that extent.

Your statutory rights are not affected by this waiver.`,
  },
  {
    id: 'consumer-rights-act',
    title: 'UK: Consumer Rights Act 2015 Notice',
    jurisdictions: ['UK'],
    content: `Under the Consumer Rights Act 2015:

• Digital content (including AI-generated fitness plans) must be of satisfactory quality, fit for a particular purpose, and as described
• If digital content is faulty, you have the right to a repair or replacement
• You may also have the right to a price reduction
• Unfair terms in consumer contracts are not binding

For more information about your consumer rights, visit: citizensadvice.org.uk

This waiver does not affect your statutory rights under the Consumer Rights Act 2015.`,
  },

  // --- US-specific sections ---
  {
    id: 'arbitration',
    title: 'US: Arbitration Agreement',
    jurisdictions: ['US'],
    content: `**PLEASE READ THIS SECTION CAREFULLY. IT AFFECTS YOUR LEGAL RIGHTS.**

Any dispute, claim, or controversy arising out of or relating to this waiver or the use of ${APP_CONFIG.appName}, including the determination of the scope or applicability of this agreement to arbitrate, shall be determined by binding arbitration administered by the American Arbitration Association (AAA) in accordance with its Consumer Arbitration Rules.

• The arbitration shall be conducted by a single arbitrator
• The arbitrator's decision shall be final and binding
• Judgment on the arbitration award may be entered in any court of competent jurisdiction
• Each party shall bear its own costs and attorney's fees unless the arbitrator determines otherwise

**Class Action Waiver**: You agree that any dispute resolution proceedings will be conducted only on an individual basis and not in a class, consolidated, or representative action. If this class action waiver is found to be unenforceable, then the entirety of this arbitration agreement shall be null and void.

**Opt-Out**: You may opt out of this arbitration agreement by sending written notice to ${APP_CONFIG.contactEmail} within 30 days of accepting this waiver.`,
  },

  // --- EU-specific sections ---
  {
    id: 'eu-gdpr-rights',
    title: 'EU: GDPR Rights Reference',
    jurisdictions: ['EU'],
    content: `Under the EU General Data Protection Regulation (GDPR), you retain all rights regarding your personal data as described in the Privacy Notice, including:

• Right of access (Article 15)
• Right to rectification (Article 16)
• Right to erasure (Article 17)
• Right to restriction of processing (Article 18)
• Right to data portability (Article 20)
• Right to object (Article 21)
• Right not to be subject to solely automated decision-making (Article 22)

These rights cannot be waived by contract. Contact your local Data Protection Authority if you have concerns about how your data is processed.`,
  },
  {
    id: 'eu-consumer-protection',
    title: 'EU: Consumer Protection Notice',
    jurisdictions: ['EU'],
    content: `Under EU consumer protection law, including the Consumer Rights Directive (2011/83/EU):

• You have a 14-day right of withdrawal from digital content contracts
• Unfair contract terms are not binding on consumers
• You are entitled to a remedy if digital content does not conform to the contract

Nothing in this waiver limits your mandatory consumer rights under EU law.`,
  },
];

export function getWaiverSectionsForJurisdiction(
  jurisdiction: Jurisdiction,
): WaiverSection[] {
  return allWaiverSections.filter((section) => {
    if (section.jurisdictions === 'ALL') return true;
    return section.jurisdictions.includes(jurisdiction);
  });
}
