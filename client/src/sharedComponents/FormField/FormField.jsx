import './FormField.css';

const TEXTAREA_TYPE = 'textarea';

function FormField({
  label,
  name,
  value,
  onChange,
  type = 'text',
  isRequired = true,
  isDisabled = false,
  autoFocus = false,
}) {
  const sharedInputProps = {
    className: 'form-field-input',
    name,
    value,
    onChange,
    required: isRequired,
    disabled: isDisabled,
    autoFocus,
  };

  function buildInput() {
    if (type === TEXTAREA_TYPE) {
      return <textarea {...sharedInputProps} />;
    }
    return <input {...sharedInputProps} type={type} />;
  }

  return (
    <label className="form-field">
      {label && <span className="form-field-label">{label}</span>}
      {buildInput()}
    </label>
  );
}

export default FormField;
