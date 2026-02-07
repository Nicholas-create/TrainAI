import type { ParqAnswers, ParqAnswer } from '../context/onboardingTypes';

const PARQ_QUESTIONS = [
  { key: 'q1' as const, text: 'Has your doctor ever said that you have a heart condition and that you should only do physical activity recommended by a doctor?' },
  { key: 'q2' as const, text: 'Do you feel pain in your chest when you do physical activity?' },
  { key: 'q3' as const, text: 'In the past month, have you had chest pain when you were not doing physical activity?' },
  { key: 'q4' as const, text: 'Do you lose your balance because of dizziness or do you ever lose consciousness?' },
  { key: 'q5' as const, text: 'Do you have a bone or joint problem that could be made worse by a change in your physical activity?' },
  { key: 'q6' as const, text: 'Is your doctor currently prescribing drugs for your blood pressure or heart condition?' },
  { key: 'q7' as const, text: 'Do you know of any other reason why you should not do physical activity?' },
];

export { PARQ_QUESTIONS };

export function hasRiskyAnswers(answers: ParqAnswers): boolean {
  return Object.values(answers).some(
    (answer: ParqAnswer) => answer === 'yes'
  );
}

export function allParqAnswered(answers: ParqAnswers): boolean {
  return Object.values(answers).every(
    (answer: ParqAnswer) => answer !== ''
  );
}

const Q1_TO_Q6: (keyof ParqAnswers)[] = ['q1', 'q2', 'q3', 'q4', 'q5', 'q6'];

export function hasYesOnQ1Through6(answers: ParqAnswers): boolean {
  return Q1_TO_Q6.some((key) => answers[key] === 'yes');
}

export function hasUnsureAnswers(answers: ParqAnswers): boolean {
  return Object.values(answers).some(
    (answer: ParqAnswer) => answer === 'unsure'
  );
}

export function getTriggeredQuestions(
  answers: ParqAnswers,
): { key: string; text: string }[] {
  return PARQ_QUESTIONS.filter(
    (q) => Q1_TO_Q6.includes(q.key) && answers[q.key] === 'yes'
  ).map((q) => ({ key: q.key, text: q.text }));
}
