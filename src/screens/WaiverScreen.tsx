import { useNavigate } from 'react-router-dom';
import { useOnboarding } from '../context/OnboardingContext';
import { getWaiverSectionsForJurisdiction } from '../legal/waiverContent';
import { isWaiverValid } from '../utils/validation';
import { getStepInfo } from '../utils/flowLogic';
import LegalSection from '../components/LegalSection';
import LegalText from '../components/LegalText';
import ProgressBar from '../components/ProgressBar';
import Checkbox from '../components/Checkbox';
import TextInput from '../components/TextInput';
import Button from '../components/Button';
import './WaiverScreen.css';

const JURISDICTION_LABELS: Record<string, string> = {
  UK: 'United Kingdom',
  EU: 'European Union',
  US: 'United States',
  OTHER: 'International',
};

export default function WaiverScreen() {
  const navigate = useNavigate();
  const { state, dispatch } = useOnboarding();

  const stepInfo = getStepInfo(state, '/waiver');
  const waiverSections = getWaiverSectionsForJurisdiction(state.jurisdiction);
  const valid = isWaiverValid(state);

  const signaturesMatch =
    state.waiverSignature.trim().toLowerCase() ===
    state.name.trim().toLowerCase();

  function handleNext() {
    dispatch({ type: 'SET_STEP', step: stepInfo.current });
    dispatch({ type: 'COMPLETE_ONBOARDING' });
    navigate('/first-win');
  }

  return (
    <div className="screen">
      <ProgressBar current={stepInfo.current} total={stepInfo.total} />
      <h2>Waiver & Release</h2>

      <div className="waiver__jurisdiction-badge">
        <span className="badge badge--primary">
          {JURISDICTION_LABELS[state.jurisdiction] || state.jurisdiction}
        </span>
      </div>

      <p className="waiver__intro">
        Please read the following waiver carefully. By signing below, you
        acknowledge and agree to these terms.
      </p>

      <div className="waiver__sections">
        {waiverSections.map((section) => (
          <LegalSection key={section.id} title={section.title} id={section.id}>
            <div className="waiver__section-content">
              <LegalText content={section.content} />
            </div>
          </LegalSection>
        ))}
      </div>

      <div className="waiver__consents">
        <Checkbox
          label="I have read, understand, and agree to the Waiver & Release. *"
          checked={state.waiverAccepted}
          onChange={(checked) =>
            dispatch({ type: 'SET_WAIVER_ACCEPTED', accepted: checked })
          }
          id="waiver-accept"
        />

        <Checkbox
          label="I agree to the Terms of Service. *"
          checked={state.consents.termsOfService}
          onChange={(checked) =>
            dispatch({ type: 'SET_CONSENT', field: 'termsOfService', value: checked })
          }
          id="waiver-tos"
        />

        <button
          type="button"
          className="waiver__tos-link"
          onClick={() => navigate('/terms-of-service')}
        >
          View full Terms of Service
        </button>
      </div>

      <p className="waiver__signature-hint">
        Type your full name below as your electronic signature. It must match
        the name you entered on your profile ({state.name || '...'}).
      </p>

      <TextInput
        label="Electronic Signature"
        value={state.waiverSignature}
        onChange={(val) =>
          dispatch({ type: 'SET_WAIVER_SIGNATURE', signature: val })
        }
        placeholder="Type your full name"
        required
      />

      {state.waiverSignature.trim() && (
        <p
          className={`waiver__signature-match ${
            signaturesMatch
              ? 'waiver__signature-match--ok'
              : 'waiver__signature-match--no'
          }`}
        >
          {signaturesMatch
            ? 'Signature matches your profile name.'
            : 'Signature does not match your profile name.'}
        </p>
      )}

      <div className="bottom-actions">
        <Button onClick={handleNext} disabled={!valid}>
          Accept & Continue
        </Button>
        <Button variant="secondary" onClick={() => navigate('/ai-transparency')}>
          Back
        </Button>
      </div>
    </div>
  );
}
