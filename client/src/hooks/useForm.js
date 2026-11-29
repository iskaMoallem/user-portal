import { useState } from 'react';

function useForm(initialValues, submitAction) {
  const [formValues, setFormValues] = useState(initialValues);
  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleFieldChange(event) {
    const { name, value } = event.target;
    setFormValues((previousValues) => ({ ...previousValues, [name]: value }));
  }

  function resetFormValues() {
    setFormValues(initialValues);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setErrorMessage('');
    setIsSubmitting(true);
    try {
      await submitAction(formValues, resetFormValues);
    }
    catch (error) {
      setErrorMessage(error.message);
    }
    finally {
      setIsSubmitting(false);
    }
  }

  return { formValues, errorMessage, isSubmitting, handleFieldChange, handleSubmit };
}

export default useForm;
