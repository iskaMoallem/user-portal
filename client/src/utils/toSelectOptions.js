function toSelectOptions(fieldOptions) {
  return fieldOptions.map((fieldOption) => ({ 
    value: fieldOption.field, label: fieldOption.label }));
}

export default toSelectOptions;
