import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { exportDataAsJSON, deleteAllData } from '../utils/dataExport';
import { APP_CONFIG } from '../constants/appConfig';
import Modal from '../components/Modal';
import Button from '../components/Button';
import './DataRightsScreen.css';

export default function DataRightsScreen() {
  const navigate = useNavigate();
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  function handleExport() {
    exportDataAsJSON();
  }

  function handleDelete() {
    deleteAllData();
    setShowDeleteModal(false);
    navigate('/welcome');
  }

  return (
    <div className="screen">
      <h2>Manage My Data</h2>

      <p className="data-rights__intro">
        You have the right to access, export, and delete your personal data at
        any time. Use the options below to exercise these rights.
      </p>

      <div className="data-rights__section">
        <h3>Export My Data</h3>
        <p>
          Download a copy of all your data stored by TrainAI in JSON format.
          This includes your health screening answers, profile information,
          goals, and consent records.
        </p>
        <Button variant="secondary" onClick={handleExport}>
          Export Data as JSON
        </Button>
      </div>

      <div className="data-rights__section">
        <h3>Delete All My Data</h3>
        <p>
          Permanently delete all your data from this device. This action cannot
          be undone. You will need to complete onboarding again.
        </p>
        <Button variant="danger" onClick={() => setShowDeleteModal(true)}>
          Delete All Data
        </Button>
      </div>

      <div className="data-rights__section">
        <h3>Contact Us</h3>
        <p>
          For other data subject requests (access, rectification, restriction,
          objection), please contact:
        </p>
        <p className="data-rights__contact">
          <strong>Email:</strong> {APP_CONFIG.contactEmail}<br />
          <strong>Data Protection Officer:</strong> {APP_CONFIG.dpoEmail}
        </p>
      </div>

      {showDeleteModal && (
        <Modal title="Delete All Data?" onClose={() => setShowDeleteModal(false)}>
          <p>
            This will permanently delete all your data from this device,
            including your health screening answers, profile, goals, and consent
            records.
          </p>
          <p><strong>This action cannot be undone.</strong></p>
          <div className="modal__actions">
            <Button variant="secondary" onClick={() => setShowDeleteModal(false)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={handleDelete}>
              Yes, Delete Everything
            </Button>
          </div>
        </Modal>
      )}

      <div className="bottom-actions">
        <Button variant="secondary" onClick={() => navigate(-1)}>
          Back
        </Button>
      </div>
    </div>
  );
}
