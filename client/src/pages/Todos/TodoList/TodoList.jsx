import EmptyListMessage from '../../../sharedComponents/EmptyListMessage/EmptyListMessage';
import TodoItem from '../TodoItem/TodoItem';
import './TodoList.css';

function TodoList({ todos, emptyListMessage, isTodoLocked, onUpdateTodo, onDeleteTodo }) {
  if (todos.length === 0) {
    return <EmptyListMessage message={emptyListMessage} />;
  }

  const todoRows = todos.map((todo) => (
    <TodoItem
      key={todo.id}
      todo={todo}
      isLocked={isTodoLocked(todo.id)}
      onUpdateTodo={onUpdateTodo}
      onDeleteTodo={onDeleteTodo}
    />
  ));

  return <ul className="todo-list">{todoRows}</ul>;
}

export default TodoList;
