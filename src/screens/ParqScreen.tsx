import { useNavigate } from 'react-router-dom';
import { useOnboarding } from '../context/OnboardingContext';
import { PARQ_QUESTIONS, hasYesOnQ1Through6, hasUnsureAnswers, hasRiskyAnswers } from '../utils/parqLogic';
import { isParqValid } from '../utils/validation';
import { getStepInfo } from '../utils/flowLogic';
import type { ParqAnswer, ParqAnswers } from '../context/onboardingTypes';
import ProgressBar from '../components/ProgressBar';
import SelectInput from '../components/SelectInput';
import Button from '../components/Button';
import './ParqScreen.css';

const ANSWER_OPTIONS = [
  { value: 'yes', label: 'Yes' },
  { value: 'no', label: 'No' },
  { value: 'unsure', label: 'Unsure' },
];

export default function ParqScreen() {
  const navigate = useNavigate();
  const { state, dispatch } = useOnboarding();

  const stepInfo = getStepInfo(state, '/parq');

  function handleAnswer(question: keyof ParqAnswers, answer: string) {
    dispatch({
      type: 'SET_PARQ_ANSWER',
      question,
      answer: answer as ParqAnswer,
    });
  }

  function handleNext() {
    dispatch({ type: 'SET_STEP', step: stepInfo.current });
    if (hasYesOnQ1Through6(state.parqAnswers)) {
      navigate('/medical-clearance');
    } else {
      navigate('/profile');
    }
  }

  const valid = isParqValid(state);
  const needsMedicalClearance = hasYesOnQ1Through6(state.parqAnswers);
  const hasUnsure = hasUnsureAnswers(state.parqAnswers);
  const risky = hasRiskyAnswers(state.parqAnswers);

  return (
    <div className="screen">
      <ProgressBar current={stepInfo.current} total={stepInfo.total} />
      <h2>Health Screening</h2>
      <p className="parq__intro">
        These 7 questions help us understand your health background. Answer
        honestly — there are no wrong answers.
      </p>

      {PARQ_QUESTIONS.map((q, index) => (
        <div key={q.key} className="parq__question">
          <p className="parq__question-text">
            <span className="parq__question-number">{index + 1}. </span>
            {q.text}
          </p>
          <SelectInput
            label=""
            id={`parq-${q.key}`}
            value={state.parqAnswers[q.key]}
            onChange={(val) => handleAnswer(q.key, val)}
            options={ANSWER_OPTIONS}
            placeholder="Select your answer..."
            required
          />
        </div>
      ))}

      {needsMedicalClearance && (
        <div className="alert alert--danger" role="alert">
          <strong>Medical clearance required:</strong> Based on your answers to
          questions 1-6, medical clearance will be required on the next screen
          before you can proceed.
        </div>
      )}

      {!needsMedicalClearance && risky && (
        <div className="alert alert--warning" role="alert">
          <strong>Important:</strong> Based on your answers, we recommend
          consulting with your doctor before beginning a new exercise program.
          You can still continue, but please exercise caution.
        </div>
      )}

      {hasUnsure && !needsMedicalClearance && (
        <div className="alert alert--warning" role="alert">
          <strong>Unsure answers detected:</strong> If you are unsure about any
          health screening questions, we strongly recommend consulting with your
          doctor before starting an exercise programme.
        </div>
      )}

      <div className="bottom-actions">
        <Button onClick={handleNext} disabled={!valid}>
          Continue
        </Button>
        <Button variant="secondary" onClick={() => navigate('/privacy-notice')}>
          Back
        </Button>
      </div>
    </div>
  );
}
