import { useNavigate } from 'react-router-dom';
import { useOnboarding } from '../context/OnboardingContext';
import { isProfileValid } from '../utils/validation';
import { getStepInfo, getPrevPath } from '../utils/flowLogic';
import type { UnitSystem } from '../context/onboardingTypes';
import ProgressBar from '../components/ProgressBar';
import TextInput from '../components/TextInput';
import Button from '../components/Button';
import './ProfileScreen.css';

export default function ProfileScreen() {
  const navigate = useNavigate();
  const { state, dispatch } = useOnboarding();

  function setField(field: string, value: string) {
    dispatch({ type: 'SET_PROFILE_FIELD', field, value });
  }

  function setUnits(unitSystem: UnitSystem) {
    dispatch({ type: 'SET_UNIT_SYSTEM', unitSystem });
  }

  const stepInfo = getStepInfo(state, '/profile');
  const prevPath = getPrevPath(state, '/profile');

  function handleNext() {
    dispatch({ type: 'SET_STEP', step: stepInfo.current });
    navigate('/goals');
  }

  const valid = isProfileValid(state);

  return (
    <div className="screen">
      <ProgressBar current={stepInfo.current} total={stepInfo.total} />
      <h2>Your Profile</h2>

      <TextInput
        label="Full Name"
        value={state.name}
        onChange={(val) => setField('name', val)}
        placeholder="Enter your full name"
        required
      />

      <TextInput
        label="Age"
        value={state.age}
        onChange={(val) => setField('age', val)}
        type="number"
        placeholder="e.g. 55"
        min="13"
        max="120"
        required
      />

      <div className="form-group">
        <p className="profile__section-label">Unit System</p>
        <div className="profile__units" role="radiogroup" aria-label="Unit system">
          <button
            type="button"
            className={`profile__unit-btn ${state.unitSystem === 'imperial' ? 'profile__unit-btn--active' : ''}`}
            onClick={() => setUnits('imperial')}
            role="radio"
            aria-checked={state.unitSystem === 'imperial'}
          >
            Imperial (ft/lbs)
          </button>
          <button
            type="button"
            className={`profile__unit-btn ${state.unitSystem === 'metric' ? 'profile__unit-btn--active' : ''}`}
            onClick={() => setUnits('metric')}
            role="radio"
            aria-checked={state.unitSystem === 'metric'}
          >
            Metric (cm/kg)
          </button>
        </div>
      </div>

      {state.unitSystem === 'imperial' ? (
        <>
          <div className="inline-row">
            <TextInput
              label="Height (ft)"
              value={state.heightFeet}
              onChange={(val) => setField('heightFeet', val)}
              type="number"
              placeholder="5"
              min="3"
              max="8"
              required
            />
            <TextInput
              label="Height (in)"
              value={state.heightInches}
              onChange={(val) => setField('heightInches', val)}
              type="number"
              placeholder="10"
              min="0"
              max="11"
            />
          </div>
          <TextInput
            label="Weight (lbs)"
            value={state.weightLbs}
            onChange={(val) => setField('weightLbs', val)}
            type="number"
            placeholder="e.g. 180"
            min="50"
            max="700"
            required
          />
        </>
      ) : (
        <>
          <TextInput
            label="Height (cm)"
            value={state.heightCm}
            onChange={(val) => setField('heightCm', val)}
            type="number"
            placeholder="e.g. 175"
            min="90"
            max="250"
            required
          />
          <TextInput
            label="Weight (kg)"
            value={state.weightKg}
            onChange={(val) => setField('weightKg', val)}
            type="number"
            placeholder="e.g. 80"
            min="25"
            max="320"
            required
          />
        </>
      )}

      <TextInput
        label="Current Medications"
        value={state.medications}
        onChange={(val) => setField('medications', val)}
        type="textarea"
        placeholder="List any medications you're currently taking (optional)"
        hint="This helps us avoid exercises that might conflict with your medication."
      />

      <div className="bottom-actions">
        <Button onClick={handleNext} disabled={!valid}>
          Continue
        </Button>
        <Button variant="secondary" onClick={() => navigate(prevPath || '/parq')}>
          Back
        </Button>
      </div>
    </div>
  );
}
