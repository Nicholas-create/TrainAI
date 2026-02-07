import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useOnboarding } from '../context/OnboardingContext';
import { isGoalsValid } from '../utils/validation';
import { getStepInfo } from '../utils/flowLogic';
import type { Injury, InjuryStatus, TrainingGoal, FitnessLevel } from '../context/onboardingTypes';
import ProgressBar from '../components/ProgressBar';
import SelectInput from '../components/SelectInput';
import TextInput from '../components/TextInput';
import SliderInput from '../components/SliderInput';
import Button from '../components/Button';
import Modal from '../components/Modal';
import './GoalsScreen.css';

const GOAL_OPTIONS = [
  { value: 'general-fitness', label: 'General Fitness' },
  { value: 'strength', label: 'Build Strength' },
  { value: 'flexibility', label: 'Improve Flexibility' },
  { value: 'balance', label: 'Improve Balance' },
  { value: 'pain-management', label: 'Pain Management' },
  { value: 'weight-loss', label: 'Weight Loss' },
  { value: 'sport-performance', label: 'Sport Performance' },
];

const LEVEL_OPTIONS = [
  { value: 'beginner', label: 'Beginner' },
  { value: 'intermediate', label: 'Intermediate' },
  { value: 'advanced', label: 'Advanced' },
];

const BODY_LOCATION_OPTIONS = [
  { value: 'neck', label: 'Neck' },
  { value: 'shoulder', label: 'Shoulder' },
  { value: 'upper-back', label: 'Upper Back' },
  { value: 'lower-back', label: 'Lower Back' },
  { value: 'elbow', label: 'Elbow' },
  { value: 'wrist-hand', label: 'Wrist / Hand' },
  { value: 'hip', label: 'Hip' },
  { value: 'knee', label: 'Knee' },
  { value: 'ankle-foot', label: 'Ankle / Foot' },
  { value: 'other', label: 'Other' },
];

const STATUS_OPTIONS = [
  { value: 'active', label: 'Active (currently hurts)' },
  { value: 'recovering', label: 'Recovering' },
  { value: 'chronic', label: 'Chronic (long-term)' },
];

const EMPTY_INJURY: Omit<Injury, 'id'> = {
  name: '',
  bodyLocation: '',
  severity: 5,
  status: 'active',
};

export default function GoalsScreen() {
  const navigate = useNavigate();
  const { state, dispatch } = useOnboarding();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [injuryForm, setInjuryForm] = useState(EMPTY_INJURY);

  function openAddModal() {
    setEditingId(null);
    setInjuryForm(EMPTY_INJURY);
    setModalOpen(true);
  }

  function openEditModal(injury: Injury) {
    setEditingId(injury.id);
    setInjuryForm({
      name: injury.name,
      bodyLocation: injury.bodyLocation,
      severity: injury.severity,
      status: injury.status,
    });
    setModalOpen(true);
  }

  function handleSaveInjury() {
    if (!injuryForm.name.trim() || !injuryForm.bodyLocation) return;

    if (editingId) {
      dispatch({
        type: 'UPDATE_INJURY',
        injury: { ...injuryForm, id: editingId },
      });
    } else {
      dispatch({
        type: 'ADD_INJURY',
        injury: { ...injuryForm, id: crypto.randomUUID() },
      });
    }
    setModalOpen(false);
  }

  function handleDeleteInjury(id: string) {
    dispatch({ type: 'DELETE_INJURY', id });
  }

  const stepInfo = getStepInfo(state, '/goals');

  function handleNext() {
    dispatch({ type: 'SET_STEP', step: stepInfo.current });
    navigate('/ai-transparency');
  }

  const valid = isGoalsValid(state);
  const injuryFormValid = injuryForm.name.trim() !== '' && injuryForm.bodyLocation !== '';

  return (
    <div className="screen">
      <ProgressBar current={stepInfo.current} total={stepInfo.total} />
      <h2>Goals & Injuries</h2>

      <SelectInput
        label="Training Goal"
        value={state.trainingGoal}
        onChange={(val) => dispatch({ type: 'SET_TRAINING_GOAL', goal: val as TrainingGoal })}
        options={GOAL_OPTIONS}
        placeholder="What do you want to achieve?"
        required
      />

      <SelectInput
        label="Fitness Level"
        value={state.fitnessLevel}
        onChange={(val) => dispatch({ type: 'SET_FITNESS_LEVEL', level: val as FitnessLevel })}
        options={LEVEL_OPTIONS}
        placeholder="How would you describe your current level?"
        required
      />

      {/* Injuries Section */}
      <div className="form-group">
        <div className="goals__injuries-header">
          <p className="goals__injuries-title">Injuries & Limitations</p>
          <Button variant="secondary" size="small" onClick={openAddModal}>
            + Add Injury
          </Button>
        </div>

        {state.injuries.length === 0 ? (
          <p className="goals__no-injuries">No injuries added — great!</p>
        ) : (
          <ul className="goals__injury-list">
            {state.injuries.map((injury) => (
              <li key={injury.id} className="goals__injury-item">
                <div className="goals__injury-info">
                  <span className="goals__injury-name">{injury.name}</span>
                  <p className="goals__injury-details">
                    {injury.bodyLocation} &middot; Severity: {injury.severity}/10 &middot;{' '}
                    {injury.status}
                  </p>
                </div>
                <div className="goals__injury-actions">
                  <button
                    className="goals__injury-btn"
                    onClick={() => openEditModal(injury)}
                    aria-label={`Edit ${injury.name}`}
                  >
                    Edit
                  </button>
                  <button
                    className="goals__injury-btn goals__injury-btn--delete"
                    onClick={() => handleDeleteInjury(injury.id)}
                    aria-label={`Delete ${injury.name}`}
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Injury Modal */}
      {modalOpen && (
        <Modal
          title={editingId ? 'Edit Injury' : 'Add Injury'}
          onClose={() => setModalOpen(false)}
        >
          <TextInput
            label="Injury Name"
            value={injuryForm.name}
            onChange={(val) => setInjuryForm({ ...injuryForm, name: val })}
            placeholder="e.g. Torn ACL, Lower back pain"
            required
          />

          <SelectInput
            label="Body Location"
            value={injuryForm.bodyLocation}
            onChange={(val) => setInjuryForm({ ...injuryForm, bodyLocation: val })}
            options={BODY_LOCATION_OPTIONS}
            placeholder="Select body area..."
            required
          />

          <SliderInput
            label="Severity"
            value={injuryForm.severity}
            onChange={(val) => setInjuryForm({ ...injuryForm, severity: val })}
          />

          <SelectInput
            label="Status"
            value={injuryForm.status}
            onChange={(val) => setInjuryForm({ ...injuryForm, status: val as InjuryStatus })}
            options={STATUS_OPTIONS}
          />

          <div className="modal__actions">
            <Button variant="secondary" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSaveInjury} disabled={!injuryFormValid}>
              {editingId ? 'Save Changes' : 'Add Injury'}
            </Button>
          </div>
        </Modal>
      )}

      <div className="bottom-actions">
        <Button onClick={handleNext} disabled={!valid}>
          Continue
        </Button>
        <Button variant="secondary" onClick={() => navigate('/profile')}>
          Back
        </Button>
      </div>
    </div>
  );
}
