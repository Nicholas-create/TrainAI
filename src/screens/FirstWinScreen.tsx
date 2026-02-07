import { useNavigate } from 'react-router-dom';
import { useOnboarding } from '../context/OnboardingContext';
import { clearState } from '../utils/storage';
import { getStepInfo } from '../utils/flowLogic';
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
  const navigate = useNavigate();
  const { state } = useOnboarding();
  const stepInfo = getStepInfo(state, '/first-win');

  function handleStartTraining() {
    clearState();
    alert('Onboarding complete! In a full app, this would navigate to your training dashboard.');
  }

  return (
    <div className="screen first-win">
      <ProgressBar current={stepInfo.current} total={stepInfo.total} />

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

      <div className="first-win__consents">
        <p className="first-win__consents-title">Consent Summary</p>
        <div className="first-win__consent-row">
          <span>Privacy Notice</span>
          <span className={state.consents.privacyNotice ? 'first-win__consent--yes' : 'first-win__consent--no'}>
            {state.consents.privacyNotice ? 'Accepted' : 'Not accepted'}
          </span>
        </div>
        <div className="first-win__consent-row">
          <span>Health Data Processing</span>
          <span className={state.consents.healthDataProcessing ? 'first-win__consent--yes' : 'first-win__consent--no'}>
            {state.consents.healthDataProcessing ? 'Accepted' : 'Not accepted'}
          </span>
        </div>
        <div className="first-win__consent-row">
          <span>Automated Decision-Making</span>
          <span className={state.consents.automatedDecisionMaking ? 'first-win__consent--yes' : 'first-win__consent--no'}>
            {state.consents.automatedDecisionMaking ? 'Accepted' : 'Not accepted'}
          </span>
        </div>
        <div className="first-win__consent-row">
          <span>Anonymised Data for AI</span>
          <span className={state.consents.anonymizedDataForAI ? 'first-win__consent--yes' : 'first-win__consent--no'}>
            {state.consents.anonymizedDataForAI ? 'Opted in' : 'Opted out'}
          </span>
        </div>
        <div className="first-win__consent-row">
          <span>AI Transparency</span>
          <span className={state.consents.aiTransparencyAcknowledged ? 'first-win__consent--yes' : 'first-win__consent--no'}>
            {state.consents.aiTransparencyAcknowledged ? 'Acknowledged' : 'Not acknowledged'}
          </span>
        </div>
        <div className="first-win__consent-row">
          <span>Terms of Service</span>
          <span className={state.consents.termsOfService ? 'first-win__consent--yes' : 'first-win__consent--no'}>
            {state.consents.termsOfService ? 'Accepted' : 'Not accepted'}
          </span>
        </div>
      </div>

      <div className="bottom-actions">
        <Button onClick={handleStartTraining}>Start Training</Button>
        <Button variant="secondary" onClick={() => navigate('/data-rights')}>
          Manage My Data
        </Button>
      </div>
    </div>
  );
}
