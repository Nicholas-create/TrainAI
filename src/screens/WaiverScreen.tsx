import { useNavigate } from 'react-router-dom';
import { useOnboarding } from '../context/OnboardingContext';
import { isWaiverValid } from '../utils/validation';
import ProgressBar from '../components/ProgressBar';
import Checkbox from '../components/Checkbox';
import TextInput from '../components/TextInput';
import Button from '../components/Button';
import './WaiverScreen.css';

export default function WaiverScreen() {
  const navigate = useNavigate();
  const { state, dispatch } = useOnboarding();

  function handleNext() {
    dispatch({ type: 'SET_STEP', step: 4 });
    dispatch({ type: 'COMPLETE_ONBOARDING' });
    navigate('/first-win');
  }

  const valid = isWaiverValid(state);

  const signaturesMatch =
    state.waiverSignature.trim().toLowerCase() ===
    state.name.trim().toLowerCase();

  return (
    <div className="screen">
      <ProgressBar current={4} total={5} />
      <h2>Waiver & Consent</h2>

      <div className="waiver__text" tabIndex={0} role="document" aria-label="Waiver text">
        <h3>Assumption of Risk & Waiver of Liability</h3>
        <p>
          By signing below, I acknowledge and agree to the following terms in
          connection with my use of the TrainAI application and its AI-generated
          fitness recommendations:
        </p>

        <h3>1. Voluntary Participation</h3>
        <p>
          I voluntarily choose to participate in the exercise and fitness
          activities recommended by TrainAI. I understand that physical activity
          involves inherent risks, including but not limited to muscle strain,
          joint injury, cardiovascular events, and aggravation of pre-existing
          conditions.
        </p>

        <h3>2. AI-Generated Content</h3>
        <p>
          I understand that TrainAI uses artificial intelligence to generate
          personalized training plans. While the AI considers my input (health
          history, injuries, goals), it is not a licensed medical professional
          and its recommendations should not be considered medical advice.
        </p>

        <h3>3. Medical Clearance</h3>
        <p>
          I confirm that I have consulted with (or will consult with) a qualified
          healthcare provider before beginning any new exercise program,
          especially if I have answered "Yes" to any PAR-Q health screening
          questions.
        </p>

        <h3>4. Limitation of Liability</h3>
        <p>
          I release TrainAI, its creators, and affiliates from any and all
          liability for injuries, damages, or adverse health outcomes that may
          result from following the AI-generated training recommendations.
        </p>

        <h3>5. Data Usage</h3>
        <p>
          I consent to the collection and storage of my health and fitness data
          as entered during the onboarding process. This data is stored locally
          on my device and is used solely to personalize my training experience.
        </p>
      </div>

      <div className="waiver__checkbox">
        <Checkbox
          label="I have read, understand, and agree to the above waiver and consent terms."
          checked={state.waiverAccepted}
          onChange={(checked) =>
            dispatch({ type: 'SET_WAIVER_ACCEPTED', accepted: checked })
          }
          id="waiver-accept"
        />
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
        <Button variant="secondary" onClick={() => navigate('/goals')}>
          Back
        </Button>
      </div>
    </div>
  );
}
