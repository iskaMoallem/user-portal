import { useState } from 'react';
import './ConfirmDeleteButton.css';

const DELETE_TEXT = 'מחק';
const CONFIRM_QUESTION = 'למחוק?';
const CONFIRM_YES_TEXT = 'כן';
const CONFIRM_NO_TEXT = 'לא';

function ConfirmDeleteButton({ onConfirmDelete, isLocked }) {
  const [isAskingConfirmation, setIsAskingConfirmation] = useState(false);

  function askForConfirmation() {
    setIsAskingConfirmation(true);
  }

  function cancelDelete() {
    setIsAskingConfirmation(false);
  }

  async function confirmDelete() {
    const isDeleted = await onConfirmDelete();
    if (!isDeleted) {
      setIsAskingConfirmation(false);
    }
  }

  if (!isAskingConfirmation) {
    return (
      <button
        className="button-small button-outline confirm-delete-button"
        onClick={askForConfirmation}
        disabled={isLocked}
      >
        {DELETE_TEXT}
      </button>
    );
  }

  return (
    <span className="confirm-delete">
      <span className="confirm-delete-question">{CONFIRM_QUESTION}</span>
      <button
        className="button-small confirm-delete-yes"
        onClick={confirmDelete}
        disabled={isLocked}
      >
        {CONFIRM_YES_TEXT}
      </button>
      <button
        className="button-small button-outline"
        onClick={cancelDelete}
        disabled={isLocked}
      >
        {CONFIRM_NO_TEXT}
      </button>
    </span>
  );
}

export default ConfirmDeleteButton;
