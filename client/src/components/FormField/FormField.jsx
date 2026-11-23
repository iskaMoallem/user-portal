import './FormField.css';

function FormField({ label, name, value, onChange, type = 'text', isRequired = true }) {
  return (
    <label className="form-field">
      <span className="form-field-label">{label}</span>
      <input
        className="form-field-input"
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        required={isRequired}
      />
    </label>
  );
}

export default FormField;
