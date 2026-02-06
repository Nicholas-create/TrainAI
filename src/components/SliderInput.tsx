import './SliderInput.css';

interface SliderInputProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  lowLabel?: string;
  highLabel?: string;
  id?: string;
}

export default function SliderInput({
  label,
  value,
  onChange,
  min = 1,
  max = 10,
  lowLabel = 'Mild',
  highLabel = 'Severe',
  id,
}: SliderInputProps) {
  const inputId = id ?? label.toLowerCase().replace(/\s+/g, '-');

  return (
    <div className="slider-input form-group">
      <label htmlFor={inputId}>{label}</label>
      <div className="slider-input__track">
        <input
          type="range"
          id={inputId}
          min={min}
          max={max}
          value={value}
          onChange={(e) => onChange(parseInt(e.target.value, 10))}
        />
        <span className="slider-input__value" aria-live="polite">
          {value}
        </span>
      </div>
      <div className="slider-input__labels">
        <span>{lowLabel}</span>
        <span>{highLabel}</span>
      </div>
    </div>
  );
}
