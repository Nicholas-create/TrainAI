import { useNavigate } from 'react-router-dom';
import { termsOfServiceSections } from '../legal/termsOfServiceContent';
import LegalSection from '../components/LegalSection';
import LegalText from '../components/LegalText';
import Button from '../components/Button';
import './TermsOfServiceScreen.css';

export default function TermsOfServiceScreen() {
  const navigate = useNavigate();

  return (
    <div className="screen">
      <h2>Terms of Service</h2>
      <p className="tos__intro">
        Please review the following Terms of Service. These govern your use of
        the TrainAI application.
      </p>

      <div className="tos__sections">
        {termsOfServiceSections.map((section) => (
          <LegalSection key={section.id} title={section.title} id={section.id}>
            <div className="tos__section-content">
              <LegalText content={section.content} />
            </div>
          </LegalSection>
        ))}
      </div>

      <div className="bottom-actions">
        <Button variant="secondary" onClick={() => navigate(-1)}>
          Back
        </Button>
      </div>
    </div>
  );
}
