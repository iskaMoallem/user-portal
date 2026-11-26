import ConfirmDeleteButton from '../../../components/ConfirmDeleteButton/ConfirmDeleteButton';
import ItemForm from '../../../components/ItemForm/ItemForm';
import useOpenableForm from '../../../hooks/useOpenableForm';
import { TODO_FIELD_ERROR_FINDERS } from '../../../validation/itemRules';
import { EDIT_TEXT, SAVE_TEXT, SMALL_BUTTON_CLASS } from '../../../constants/buttonTexts';
import './TodoItem.css';

const EDIT_TODO_FIELDS = [{ name: 'title', isRequired: false, autoFocus: true }];

function buildTitleClassName(isCompleted) {
  return isCompleted ? 'todo-item-title todo-item-title-completed' : 'todo-item-title';
}

function TodoItem({ todo, isLocked, onUpdateTodo, onDeleteTodo }) {
  function saveTitle({ title }) {
    return onUpdateTodo(todo.id, { title });
  }

  const { isFormOpen, openForm, closeForm, submitAndCloseForm } = useOpenableForm(saveTitle);
  const editInitialValues = { title: todo.title };

  function handleCompletedChange() {
    onUpdateTodo(todo.id, { completed: !todo.completed });
  }

  function deleteThisTodo() {
    return onDeleteTodo(todo.id);
  }

  function buildTitleArea() {
    if (isFormOpen) {
      return (
        <div className="todo-title-editor">
          <ItemForm
            fields={EDIT_TODO_FIELDS}
            fieldErrorFinders={TODO_FIELD_ERROR_FINDERS}
            initialValues={editInitialValues}
            submitText={SAVE_TEXT}
            onSubmit={submitAndCloseForm}
            onCancel={closeForm}
            isLocked={isLocked}
            buttonClassName={SMALL_BUTTON_CLASS}
          />
        </div>
      );
    }
    return <span className={buildTitleClassName(todo.completed)}>{todo.title}</span>;
  }

  function buildRowActions() {
    if (isFormOpen) {
      return null;
    }
    return (
      <span className="todo-item-actions">
        <button
          className="button-small button-outline todo-item-edit-button"
          onClick={openForm}
          disabled={isLocked}
        >
          {EDIT_TEXT}
        </button>
        <ConfirmDeleteButton onConfirmDelete={deleteThisTodo} isLocked={isLocked} />
      </span>
    );
  }

  return (
    <li className="todo-item">
      <span className="todo-item-id">{todo.id}</span>
      {buildTitleArea()}
      <input
        type="checkbox"
        className="todo-item-checkbox"
        checked={todo.completed}
        disabled={isLocked}
        onChange={handleCompletedChange}
      />
      {buildRowActions()}
    </li>
  );
}

export default TodoItem;
