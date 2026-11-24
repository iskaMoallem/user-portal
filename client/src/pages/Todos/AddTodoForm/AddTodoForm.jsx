import Form from '../../../components/Form/Form';
import { findTodoTitleError } from '../../../validation/todoRules';
import './AddTodoForm.css';

const ADD_TODO_FIELDS = [{ label: 'משימה חדשה', name: 'title' }];
const ADD_TODO_BUTTON_TEXT = 'הוספה';

function throwIfTitleInvalid(title) {
  const titleError = findTodoTitleError(title);
  if (titleError) {
    throw new Error(titleError);
  }
}

function buildNewTodo(title) {
  return { title, completed: false };
}

function AddTodoForm({ onAddTodo }) {
  async function submitNewTodo({ title }, resetFormValues) {
    throwIfTitleInvalid(title);
    const isAdded = await onAddTodo(buildNewTodo(title));
    if (isAdded) {
      resetFormValues();
    }
  }

  return (
    <div className="add-todo-form">
      <Form fields={ADD_TODO_FIELDS} submitAction={submitNewTodo} submitText={ADD_TODO_BUTTON_TEXT} />
    </div>
  );
}

export default AddTodoForm;
