import { useState } from 'react';
import ErrorMessage from '../../../../components/ErrorMessage/ErrorMessage';
import { findTodoTitleError } from '../../../../validation/todoRules';
import '../../../../components/FormField/FormField.css';
import './TodoTitleEditor.css';

const SAVE_TEXT = 'שמור';
const CANCEL_TEXT = 'בטל';

function TodoTitleEditor({ initialTitle, isLocked, onSave, onCancel }) {
  const [draftTitle, setDraftTitle] = useState(initialTitle);
  const [validationError, setValidationError] = useState('');

  function handleTitleChange(event) {
    setDraftTitle(event.target.value);
  }

  function saveDraftTitle(event) {
    event.preventDefault();
    const titleError = findTodoTitleError(draftTitle);
    setValidationError(titleError);
    if (!titleError) {
      onSave(draftTitle);
    }
  }

  return (
    <form className="todo-title-editor" onSubmit={saveDraftTitle}>
      <input
        className="form-field-input"
        value={draftTitle}
        onChange={handleTitleChange}
        disabled={isLocked}
        autoFocus
      />
      <button type="submit" className="button-small" disabled={isLocked}>
        {SAVE_TEXT}
      </button>
      <button
        type="button"
        className="button-small button-outline"
        onClick={onCancel}
        disabled={isLocked}
      >
        {CANCEL_TEXT}
      </button>
      <ErrorMessage message={validationError} />
    </form>
  );
}

export default TodoTitleEditor;
