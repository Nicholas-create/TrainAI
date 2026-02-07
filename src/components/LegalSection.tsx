import { useState } from 'react';
import './LegalSection.css';

interface LegalSectionProps {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
  id?: string;
}

export default function LegalSection({
  title,
  children,
  defaultOpen = false,
  id,
}: LegalSectionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const sectionId = id ?? title.toLowerCase().replace(/\s+/g, '-');
  const contentId = `${sectionId}-content`;

  return (
    <div className="legal-section">
      <button
        type="button"
        className="legal-section__header"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-controls={contentId}
      >
        <span className="legal-section__title">{title}</span>
        <span className={`legal-section__chevron ${isOpen ? 'legal-section__chevron--open' : ''}`} aria-hidden="true">
          &#9662;
        </span>
      </button>
      {isOpen && (
        <div className="legal-section__content" id={contentId} role="region" aria-label={title}>
          {children}
        </div>
      )}
    </div>
  );
}
