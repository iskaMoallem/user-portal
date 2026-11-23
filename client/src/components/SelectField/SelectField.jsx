import '../FormField/FormField.css';

function SelectField({ label, value, options, onValueChange }) {
  function handleSelectChange(event) {
    onValueChange(event.target.value);
  }

  const optionElements = options.map((option) => (
    <option key={option.value} value={option.value}>
      {option.label}
    </option>
  ));

  return (
    <label className="form-field">
      <span className="form-field-label">{label}</span>
      <select className="form-field-input" value={value} onChange={handleSelectChange}>
        {optionElements}
      </select>
    </label>
  );
}

export default SelectField;
