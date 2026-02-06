import { useOnboarding } from '../context/OnboardingContext';
import { clearState } from '../utils/storage';
import ProgressBar from '../components/ProgressBar';
import Button from '../components/Button';
import './FirstWinScreen.css';

const GOAL_LABELS: Record<string, string> = {
  'general-fitness': 'General Fitness',
  strength: 'Build Strength',
  flexibility: 'Improve Flexibility',
  balance: 'Improve Balance',
  'pain-management': 'Pain Management',
  'weight-loss': 'Weight Loss',
  'sport-performance': 'Sport Performance',
};

const LEVEL_LABELS: Record<string, string> = {
  beginner: 'Beginner',
  intermediate: 'Intermediate',
  advanced: 'Advanced',
};

export default function FirstWinScreen() {
  const { state } = useOnboarding();

  function handleStartTraining() {
    clearState();
    alert('Onboarding complete! In a full app, this would navigate to your training dashboard.');
  }

  return (
    <div className="screen first-win">
      <ProgressBar current={5} total={5} />

      <div className="first-win__badge" aria-hidden="true">&#10003;</div>

      <h1 className="first-win__title">You Did It!</h1>
      <p className="first-win__subtitle">
        Your personalized plan is ready to go.
      </p>

      <div className="first-win__summary">
        <p className="first-win__summary-title">Your Profile Summary</p>

        <div className="first-win__summary-row">
          <span className="first-win__summary-label">Name</span>
          <span className="first-win__summary-value">{state.name}</span>
        </div>

        <div className="first-win__summary-row">
          <span className="first-win__summary-label">Age</span>
          <span className="first-win__summary-value">{state.age}</span>
        </div>

        <div className="first-win__summary-row">
          <span className="first-win__summary-label">Goal</span>
          <span className="first-win__summary-value">
            {GOAL_LABELS[state.trainingGoal] || state.trainingGoal}
          </span>
        </div>

        <div className="first-win__summary-row">
          <span className="first-win__summary-label">Fitness Level</span>
          <span className="first-win__summary-value">
            {LEVEL_LABELS[state.fitnessLevel] || state.fitnessLevel}
          </span>
        </div>

        <div className="first-win__summary-row">
          <span className="first-win__summary-label">Injuries</span>
          <span className="first-win__summary-value">
            {state.injuries.length === 0
              ? 'None'
              : `${state.injuries.length} tracked`}
          </span>
        </div>
      </div>

      <div className="bottom-actions">
        <Button onClick={handleStartTraining}>Start Training</Button>
      </div>
    </div>
  );
}
