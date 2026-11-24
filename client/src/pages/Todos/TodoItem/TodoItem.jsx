import { useState } from 'react';
import ConfirmDeleteButton from '../../../components/ConfirmDeleteButton/ConfirmDeleteButton';
import TodoTitleEditor from './TodoTitleEditor/TodoTitleEditor';
import './TodoItem.css';

const EDIT_TEXT = 'עריכה';

function buildTitleClassName(isCompleted) {
  return isCompleted ? 'todo-item-title todo-item-title-completed' : 'todo-item-title';
}

function TodoItem({ todo, isLocked, onUpdateTodo, onDeleteTodo }) {
  const [isEditing, setIsEditing] = useState(false);

  function startEditing() {
    setIsEditing(true);
  }

  function stopEditing() {
    setIsEditing(false);
  }

  function handleCompletedChange() {
    onUpdateTodo(todo.id, { completed: !todo.completed });
  }

  async function saveTitle(newTitle) {
    const isSaved = await onUpdateTodo(todo.id, { title: newTitle });
    if (isSaved) {
      stopEditing();
    }
  }

  function deleteThisTodo() {
    return onDeleteTodo(todo.id);
  }

  function buildTitleArea() {
    if (isEditing) {
      return (
        <TodoTitleEditor
          initialTitle={todo.title}
          isLocked={isLocked}
          onSave={saveTitle}
          onCancel={stopEditing}
        />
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
