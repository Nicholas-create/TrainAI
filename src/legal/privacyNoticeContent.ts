import { APP_CONFIG } from '../constants/appConfig';

export interface PrivacySection {
  id: string;
  title: string;
  content: string;
  defaultOpen?: boolean;
}

export const privacyNoticeSections: PrivacySection[] = [
  {
    id: 'controller',
    title: '1. Data Controller',
    defaultOpen: true,
    content: `${APP_CONFIG.companyName} is the data controller responsible for your personal data.

Contact: ${APP_CONFIG.contactEmail}
Data Protection Officer: ${APP_CONFIG.dpoEmail}`,
  },
  {
    id: 'data-collected',
    title: '2. Data We Collect',
    content: `We collect the following categories of personal data during onboarding:

• **Health screening responses** (PAR-Q questionnaire answers)
• **Medical information** (injury history, current medications, medical clearance status)
• **Physical measurements** (age, height, weight)
• **Fitness data** (training goals, fitness level)
• **Identity data** (name, electronic signature)
• **Technical data** (jurisdiction/timezone, consent records, timestamps)

Some of this data constitutes **special category data** (health data) under UK GDPR / EU GDPR Article 9.`,
  },
  {
    id: 'legal-basis',
    title: '3. Legal Basis for Processing',
    content: `We process your personal data on the following legal bases:

• **Explicit consent** (Article 9(2)(a) UK GDPR / EU GDPR) for health and special category data
• **Legitimate interests** (Article 6(1)(f)) for app functionality and security
• **Contract performance** (Article 6(1)(b)) for providing the fitness planning service

You may withdraw your consent at any time. Withdrawal does not affect the lawfulness of processing carried out before withdrawal.`,
  },
  {
    id: 'purpose',
    title: '4. How We Use Your Data',
    content: `Your data is used to:

• Generate personalised AI fitness recommendations
• Adapt training plans based on your health conditions and injuries
• Ensure exercises are appropriate for your physical profile
• Maintain records of your consent and legal agreements
• Improve our AI model (only if you opt in to anonymised data sharing)`,
  },
  {
    id: 'automated-decisions',
    title: '5. Automated Decision-Making',
    content: `TrainAI uses **automated decision-making** including profiling to generate your fitness plan. This means:

• An AI algorithm analyses your health data, physical profile, and goals
• It generates exercise recommendations **without human review**
• These recommendations directly affect the training plan you receive

Under Article 22 of the GDPR, you have the right to:

• **Request human oversight** of AI-generated recommendations
• **Express your point of view** about automated decisions
• **Contest decisions** made solely by automated processing

To exercise these rights, contact: ${APP_CONFIG.contactEmail}`,
  },
  {
    id: 'storage',
    title: '6. Data Storage & Security',
    content: `• Your data is stored **locally on your device** using encrypted storage
• Data is encrypted using AES-256-GCM encryption
• No data is transmitted to external servers during onboarding
• Data is retained until you choose to delete it

If you opt in to anonymised data sharing for AI improvement, anonymised and aggregated data may be processed on our servers.`,
  },
  {
    id: 'transfers',
    title: '7. International Transfers',
    content: `Your onboarding data is stored locally on your device and is not transferred internationally.

If you opt in to anonymised data sharing, any transfers outside the UK/EEA will be subject to appropriate safeguards under Chapter V of the GDPR.`,
  },
  {
    id: 'retention',
    title: '8. Data Retention',
    content: `• **Onboarding data**: Retained on your device until you delete it
• **Consent records**: Retained for the duration of your use of the app plus 6 years (for legal compliance)
• **Anonymised data** (if opted in): Retained indefinitely as it cannot be linked back to you`,
  },
  {
    id: 'rights',
    title: '9. Your Rights',
    defaultOpen: true,
    content: `Under the UK GDPR / EU GDPR, you have the right to:

• **Access** your personal data (Article 15)
• **Rectify** inaccurate data (Article 16)
• **Erase** your data ("right to be forgotten") (Article 17)
• **Restrict** processing (Article 18)
• **Data portability** — receive your data in a structured, machine-readable format (Article 20)
• **Object** to processing (Article 21)
• **Withdraw consent** at any time (Article 7(3))
• **Lodge a complaint** with a supervisory authority

**UK**: Information Commissioner's Office (ICO) — ico.org.uk
**EU**: Your local Data Protection Authority

To exercise any of these rights, contact: ${APP_CONFIG.contactEmail}

You can also export or delete your data directly within the app after completing onboarding.`,
  },
  {
    id: 'children',
    title: '10. Children',
    content: `TrainAI is not intended for use by individuals under the age of 18. We do not knowingly collect data from children.`,
  },
  {
    id: 'updates',
    title: '11. Updates to This Notice',
    content: `We may update this privacy notice from time to time. We will notify you of material changes through the app and request renewed consent where required.

This notice was last updated on the date shown at the bottom of this screen.`,
  },
];
