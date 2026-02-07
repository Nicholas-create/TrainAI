import { useNavigate } from 'react-router-dom';
import { useOnboarding } from '../context/OnboardingContext';
import { getTriggeredQuestions } from '../utils/parqLogic';
import { isMedicalClearanceValid } from '../utils/validation';
import { getStepInfo } from '../utils/flowLogic';
import ProgressBar from '../components/ProgressBar';
import Checkbox from '../components/Checkbox';
import Button from '../components/Button';
import './MedicalClearanceScreen.css';

export default function MedicalClearanceScreen() {
  const navigate = useNavigate();
  const { state, dispatch } = useOnboarding();

  const stepInfo = getStepInfo(state, '/medical-clearance');
  const triggered = getTriggeredQuestions(state.parqAnswers);
  const valid = isMedicalClearanceValid(state);

  function handleNext() {
    dispatch({ type: 'SET_STEP', step: stepInfo.current });
    navigate('/profile');
  }

  return (
    <div className="screen">
      <ProgressBar current={stepInfo.current} total={stepInfo.total} />
      <h2>Medical Clearance Required</h2>

      <div className="alert alert--danger" role="alert">
        <strong>DO NOT proceed if your doctor has advised against physical activity.</strong>
      </div>

      <p className="medical__intro">
        Based on your health screening answers, medical clearance is required
        before you can safely use AI-generated fitness recommendations.
      </p>

      <div className="medical__triggered">
        <p className="medical__triggered-title">
          The following health screening responses require medical clearance:
        </p>
        <ul className="medical__triggered-list">
          {triggered.map((q) => (
            <li key={q.key}>
              <strong>Q{q.key.replace('q', '')}:</strong> {q.text}
            </li>
          ))}
        </ul>
      </div>

      <div className="medical__checkbox">
        <Checkbox
          label="I confirm I have consulted with, or will consult with, a qualified healthcare provider before beginning any exercise programme recommended by this app. I understand that proceeding without medical clearance is at my own risk."
          checked={state.medicalClearanceConfirmed}
          onChange={(checked) =>
            dispatch({ type: 'SET_MEDICAL_CLEARANCE', confirmed: checked })
          }
          id="medical-clearance-confirm"
        />
      </div>

      <div className="bottom-actions">
        <Button onClick={handleNext} disabled={!valid}>
          Continue
        </Button>
        <Button variant="secondary" onClick={() => navigate('/parq')}>
          Back
        </Button>
      </div>
    </div>
  );
}
