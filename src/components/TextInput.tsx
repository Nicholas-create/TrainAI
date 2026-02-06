import './TextInput.css';

interface TextInputProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: 'text' | 'number' | 'textarea';
  placeholder?: string;
  hint?: string;
  required?: boolean;
  min?: string;
  max?: string;
  id?: string;
}

export default function TextInput({
  label,
  value,
  onChange,
  type = 'text',
  placeholder,
  hint,
  required = false,
  min,
  max,
  id,
}: TextInputProps) {
  const inputId = id ?? label.toLowerCase().replace(/\s+/g, '-');

  return (
    <div className="text-input form-group">
      <label htmlFor={inputId}>
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </label>
      {type === 'textarea' ? (
        <textarea
          id={inputId}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          required={required}
          aria-required={required}
        />
      ) : (
        <input
          id={inputId}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          required={required}
          aria-required={required}
          min={min}
          max={max}
        />
      )}
      {hint && <p className="text-input__hint">{hint}</p>}
    </div>
  );
}
