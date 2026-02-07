import { APP_CONFIG } from '../constants/appConfig';

export interface AISection {
  id: string;
  title: string;
  content: string;
  defaultOpen?: boolean;
}

export const aiTransparencySections: AISection[] = [
  {
    id: 'how-ai-works',
    title: '1. How the AI Works',
    defaultOpen: true,
    content: `${APP_CONFIG.appName} uses an artificial intelligence model to generate personalised fitness recommendations. Here's how it works:

• **Input**: The AI analyses the information you provide — your health screening answers, physical measurements, injury history, fitness level, and training goals
• **Processing**: The AI model compares your profile against its training data to identify appropriate exercises, intensity levels, and progressions
• **Output**: A personalised training plan tailored to your specific needs and limitations

The AI does not learn or update from your individual data in real-time. It uses a pre-trained model (version ${APP_CONFIG.aiModelVersion}) that is periodically updated by our team.`,
  },
  {
    id: 'training-data',
    title: '2. Training Data & Limitations',
    defaultOpen: true,
    content: `The AI model was trained on fitness and exercise data with the following characteristics:

**Training Data Ranges:**
• Ages: ${APP_CONFIG.aiTrainingData.ageRange.min}-${APP_CONFIG.aiTrainingData.ageRange.max} years old
• Heights: ${APP_CONFIG.aiTrainingData.heightRange.min} to ${APP_CONFIG.aiTrainingData.heightRange.max} (${APP_CONFIG.aiTrainingData.heightRange.metricMin} to ${APP_CONFIG.aiTrainingData.heightRange.metricMax})

**Underrepresented Populations:**
The following groups may be underrepresented in the training data, which means recommendations may be less accurate:

${APP_CONFIG.aiTrainingData.underrepresentedPopulations.map((p) => `• ${p}`).join('\n')}

If you fall outside the training data ranges, we strongly recommend additional caution and consultation with a fitness professional or healthcare provider.`,
  },
  {
    id: 'what-ai-cannot-do',
    title: '3. What the AI Cannot Do',
    content: `The AI has important limitations you should be aware of:

• It **cannot** diagnose medical conditions or injuries
• It **cannot** replace professional medical advice or physiotherapy
• It **cannot** monitor your form or technique during exercises
• It **cannot** detect if you are experiencing pain or distress during a workout
• It **cannot** account for factors it hasn't been told about (e.g., unreported injuries, environmental conditions)
• It **cannot** guarantee safety — all physical activity carries inherent risk
• It **does not** update in real-time based on your feedback during the current session`,
  },
  {
    id: 'understanding-recommendations',
    title: '4. Understanding Your Recommendations',
    content: `When you receive your training plan, each recommendation is based on the combination of factors you've provided. In a future update, we plan to add explanations for why specific exercises were recommended or avoided.

**Current explainability**: The AI considers your injury history, fitness level, and goals when selecting exercises. If an exercise is excluded, it is typically because of a reported injury or health screening answer.

If you have questions about why a specific exercise was recommended, contact: ${APP_CONFIG.contactEmail}`,
  },
  {
    id: 'ai-updates',
    title: '5. AI Updates & Re-Consent',
    content: `The AI model is periodically updated to improve recommendations. When the AI model version changes:

• You will be notified within the app
• You will be asked to review and re-acknowledge the updated AI transparency information
• Your existing training plan may be regenerated using the updated model
• You can review the changes before continuing

**Current AI Model Version**: ${APP_CONFIG.aiModelVersion}

We are committed to transparency about how our AI evolves and will always inform you of material changes.`,
  },
];
