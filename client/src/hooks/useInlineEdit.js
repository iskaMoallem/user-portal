import { useState } from 'react';

function useInlineEdit(saveItem) {
  const [isEditing, setIsEditing] = useState(false);

  function startEditing() {
    setIsEditing(true);
  }

  function cancelEditing() {
    setIsEditing(false);
  }

  async function saveChanges(newValues) {
    const isSaved = await saveItem(newValues);
    if (isSaved) {
      setIsEditing(false);
    }
    return isSaved;
  }

  return { isEditing, startEditing, cancelEditing, saveChanges };
}

export default useInlineEdit;
