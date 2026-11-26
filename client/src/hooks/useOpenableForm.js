import { useState } from 'react';

function useOpenableForm(submitValues) {
  const [isFormOpen, setIsFormOpen] = useState(false);

  function openForm() {
    setIsFormOpen(true);
  }

  function closeForm() {
    setIsFormOpen(false);
  }

  async function submitAndCloseForm(formValues) {
    const isSubmitted = await submitValues(formValues);
    if (isSubmitted) {
      setIsFormOpen(false);
    }
    return isSubmitted;
  }

  return { isFormOpen, openForm, closeForm, submitAndCloseForm };
}

export default useOpenableForm;
