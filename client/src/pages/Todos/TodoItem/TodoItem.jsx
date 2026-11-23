import './TodoItem.css';

function buildTitleClassName(isCompleted) {
  return isCompleted ? 'todo-item-title todo-item-title-completed' : 'todo-item-title';
}

function TodoItem({ todo, isLocked, onToggleCompleted }) {
  function handleCompletedChange() {
    onToggleCompleted(todo);
  }

  return (
    <li className="todo-item">
      <span className="todo-item-id">{todo.id}</span>
      <span className={buildTitleClassName(todo.completed)}>{todo.title}</span>
      <input
        type="checkbox"
        className="todo-item-checkbox"
        checked={todo.completed}
        disabled={isLocked}
        onChange={handleCompletedChange}
      />
    </li>
  );
}

export default TodoItem;
