import ConfirmDeleteButton from '../../../components/ConfirmDeleteButton/ConfirmDeleteButton';
import ItemForm from '../../../components/ItemForm/ItemForm';
import useInlineEdit from '../../../hooks/useInlineEdit';
import { TODO_FIELD_ERROR_FINDERS } from '../../../validation/todoRules';
import './TodoItem.css';

const EDIT_TEXT = 'עריכה';
const SAVE_TEXT = 'שמור';
const SMALL_BUTTON_CLASS = 'button-small';
const EDIT_TODO_FIELDS = [{ name: 'title', isRequired: false, autoFocus: true }];

function buildTitleClassName(isCompleted) {
  return isCompleted ? 'todo-item-title todo-item-title-completed' : 'todo-item-title';
}

function TodoItem({ todo, isLocked, onUpdateTodo, onDeleteTodo }) {
  function saveTitle({ title }) {
    return onUpdateTodo(todo.id, { title });
  }

  const { isEditing, startEditing, cancelEditing, saveChanges } = useInlineEdit(saveTitle);
  const editInitialValues = { title: todo.title };

  function handleCompletedChange() {
    onUpdateTodo(todo.id, { completed: !todo.completed });
  }

  function deleteThisTodo() {
    return onDeleteTodo(todo.id);
  }

  function buildTitleArea() {
    if (isEditing) {
      return (
        <div className="todo-title-editor">
          <ItemForm
            fields={EDIT_TODO_FIELDS}
            fieldErrorFinders={TODO_FIELD_ERROR_FINDERS}
            initialValues={editInitialValues}
            submitText={SAVE_TEXT}
            onSubmit={saveChanges}
            onCancel={cancelEditing}
            isLocked={isLocked}
            buttonClassName={SMALL_BUTTON_CLASS}
          />
        </div>
      );
    }
    return <span className={buildTitleClassName(todo.completed)}>{todo.title}</span>;
  }

  function buildRowActions() {
    if (isEditing) {
      return null;
    }
    return (
      <span className="todo-item-actions">
        <button
          className="button-small button-outline todo-item-edit-button"
          onClick={startEditing}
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
