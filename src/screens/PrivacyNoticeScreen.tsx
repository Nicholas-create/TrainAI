import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useOnboarding } from '../context/OnboardingContext';
import { privacyNoticeSections } from '../legal/privacyNoticeContent';
import { detectJurisdiction } from '../utils/jurisdiction';
import { isPrivacyNoticeValid } from '../utils/validation';
import { getStepInfo } from '../utils/flowLogic';
import type { Jurisdiction } from '../context/onboardingTypes';
import LegalSection from '../components/LegalSection';
import LegalText from '../components/LegalText';
import Checkbox from '../components/Checkbox';
import SelectInput from '../components/SelectInput';
import ProgressBar from '../components/ProgressBar';
import Button from '../components/Button';
import './PrivacyNoticeScreen.css';

const JURISDICTION_OPTIONS = [
  { value: 'UK', label: 'United Kingdom' },
  { value: 'EU', label: 'European Union' },
  { value: 'US', label: 'United States' },
  { value: 'OTHER', label: 'Other' },
];

export default function PrivacyNoticeScreen() {
  const navigate = useNavigate();
  const { state, dispatch } = useOnboarding();

  useEffect(() => {
    if (!state.jurisdictionDetectedAt) {
      const detected = detectJurisdiction();
      dispatch({ type: 'SET_JURISDICTION', jurisdiction: detected });
    }
  }, [state.jurisdictionDetectedAt, dispatch]);

  const stepInfo = getStepInfo(state, '/privacy-notice');
  const valid = isPrivacyNoticeValid(state);

  function handleNext() {
    dispatch({ type: 'SET_STEP', step: stepInfo.current });
    navigate('/parq');
  }

  return (
    <div className="screen">
      <ProgressBar current={stepInfo.current} total={stepInfo.total} />
      <h2>Privacy Notice</h2>
      <p className="privacy__intro">
        Please read the following privacy notice carefully. It explains how we
        collect, use, and protect your personal data.
      </p>

      <div className="privacy__sections">
        {privacyNoticeSections.map((section) => (
          <LegalSection
            key={section.id}
            title={section.title}
            defaultOpen={section.defaultOpen}
            id={section.id}
          >
            <div className="privacy__section-content">
              <LegalText content={section.content} />
            </div>
          </LegalSection>
        ))}
      </div>

      <div className="privacy__jurisdiction">
        <SelectInput
          label="Your Region"
          value={state.jurisdiction}
          onChange={(val) =>
            dispatch({ type: 'SET_JURISDICTION', jurisdiction: val as Jurisdiction })
          }
          options={JURISDICTION_OPTIONS}
          id="jurisdiction-select"
        />
        <p className="privacy__jurisdiction-hint">
          Auto-detected based on your timezone. Change if incorrect.
        </p>
      </div>

      <div className="privacy__consents">
        <h3>Consent</h3>

        <Checkbox
          label="I have read and understood this Privacy Notice. *"
          checked={state.consents.privacyNotice}
          onChange={(checked) =>
            dispatch({ type: 'SET_CONSENT', field: 'privacyNotice', value: checked })
          }
          id="consent-privacy-notice"
        />

        <Checkbox
          label="I give explicit consent for the processing of my health data as described above. *"
          checked={state.consents.healthDataProcessing}
          onChange={(checked) =>
            dispatch({ type: 'SET_CONSENT', field: 'healthDataProcessing', value: checked })
          }
          id="consent-health-data"
        />

        <Checkbox
          label="I consent to automated decision-making (AI-generated fitness recommendations) as described above. *"
          checked={state.consents.automatedDecisionMaking}
          onChange={(checked) =>
            dispatch({ type: 'SET_CONSENT', field: 'automatedDecisionMaking', value: checked })
          }
          id="consent-automated"
        />

        <Checkbox
          label="I agree to share anonymised data to help improve the AI (optional)."
          checked={state.consents.anonymizedDataForAI}
          onChange={(checked) =>
            dispatch({ type: 'SET_CONSENT', field: 'anonymizedDataForAI', value: checked })
          }
          id="consent-anonymised"
        />

        <p className="privacy__required-note">* Required to continue</p>
      </div>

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
