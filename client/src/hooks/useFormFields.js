import { useState } from 'react';

function useFormFields(initialValues) {
  const [formValues, setFormValues] = useState(initialValues);

  function handleFieldChange(event) {
    const { name, value } = event.target;
    setFormValues((previousValues) => ({ ...previousValues, [name]: value }));
  }

  return { formValues, handleFieldChange };
}

export default useFormFields;
