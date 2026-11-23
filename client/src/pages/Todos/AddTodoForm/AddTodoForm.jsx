import Form from '../../../components/Form/Form';
import { findTodoTitleError } from '../../../validation/todoRules';
import './AddTodoForm.css';

const ADD_TODO_FIELDS = [{ label: 'משימה חדשה', name: 'title' }];
const ADD_TODO_BUTTON_TEXT = 'הוספה';

function AddTodoForm({ onAddTodo }) {
  async function submitNewTodo({ title }, resetFormValues) {
    const titleError = findTodoTitleError(title);
    if (titleError) {
      throw new Error(titleError);
    }
    const isAdded = await onAddTodo({ title, completed: false });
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
