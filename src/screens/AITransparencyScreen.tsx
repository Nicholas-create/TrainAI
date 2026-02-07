import { useNavigate } from 'react-router-dom';
import { useOnboarding } from '../context/OnboardingContext';
import { aiTransparencySections } from '../legal/aiTransparencyContent';
import { isAITransparencyValid } from '../utils/validation';
import { getStepInfo } from '../utils/flowLogic';
import { APP_CONFIG } from '../constants/appConfig';
import LegalSection from '../components/LegalSection';
import LegalText from '../components/LegalText';
import Checkbox from '../components/Checkbox';
import ProgressBar from '../components/ProgressBar';
import Button from '../components/Button';
import './AITransparencyScreen.css';

export default function AITransparencyScreen() {
  const navigate = useNavigate();
  const { state, dispatch } = useOnboarding();

  const stepInfo = getStepInfo(state, '/ai-transparency');
  const valid = isAITransparencyValid(state);

  function handleAcknowledge(checked: boolean) {
    dispatch({ type: 'SET_CONSENT', field: 'aiTransparencyAcknowledged', value: checked });
    if (checked) {
      dispatch({
        type: 'SET_AI_METADATA',
        metadata: {
          modelVersion: APP_CONFIG.aiModelVersion,
          consentDate: new Date().toISOString(),
        },
      });
    }
  }

  function handleNext() {
    dispatch({ type: 'SET_STEP', step: stepInfo.current });
    navigate('/waiver');
  }

  return (
    <div className="screen">
      <ProgressBar current={stepInfo.current} total={stepInfo.total} />
      <h2>AI Transparency</h2>
      <p className="ai-transparency__intro">
        Before we generate your training plan, please review how our AI works,
        its limitations, and what it means for your recommendations.
      </p>

      <div className="ai-transparency__sections">
        {aiTransparencySections.map((section) => (
          <LegalSection
            key={section.id}
            title={section.title}
            defaultOpen={section.defaultOpen}
            id={section.id}
          >
            <div className="ai-transparency__section-content">
              <LegalText content={section.content} />
            </div>
          </LegalSection>
        ))}
      </div>

      <div className="ai-transparency__acknowledgment">
        <Checkbox
          label="I have read and understand how the AI generates my training recommendations, including its limitations and the populations it may not accurately serve. *"
          checked={state.consents.aiTransparencyAcknowledged}
          onChange={handleAcknowledge}
          id="ai-transparency-acknowledge"
        />
        <p className="ai-transparency__required-note">* Required to continue</p>
      </div>

      <div className="bottom-actions">
        <Button onClick={handleNext} disabled={!valid}>
          Continue
        </Button>
        <Button variant="secondary" onClick={() => navigate('/goals')}>
          Back
        </Button>
      </div>
    </div>
  );
}
