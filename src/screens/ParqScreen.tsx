import { useNavigate } from 'react-router-dom';
import { useOnboarding } from '../context/OnboardingContext';
import { PARQ_QUESTIONS, hasRiskyAnswers } from '../utils/parqLogic';
import { isParqValid } from '../utils/validation';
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

  function handleAnswer(question: keyof ParqAnswers, answer: string) {
    dispatch({
      type: 'SET_PARQ_ANSWER',
      question,
      answer: answer as ParqAnswer,
    });
  }

  function handleNext() {
    dispatch({ type: 'SET_STEP', step: 1 });
    navigate('/profile');
  }

  const valid = isParqValid(state);
  const risky = hasRiskyAnswers(state.parqAnswers);

  return (
    <div className="screen">
      <ProgressBar current={1} total={5} />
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

      {risky && (
        <div className="alert alert--warning" role="alert">
          <strong>Important:</strong> Based on your answers, we recommend
          consulting with your doctor before beginning a new exercise program.
          You can still continue, but please exercise caution.
        </div>
      )}

      <div className="bottom-actions">
        <Button onClick={handleNext} disabled={!valid}>
          Continue
        </Button>
        <Button variant="secondary" onClick={() => navigate('/welcome')}>
          Back
        </Button>
      </div>
    </div>
  );
}
