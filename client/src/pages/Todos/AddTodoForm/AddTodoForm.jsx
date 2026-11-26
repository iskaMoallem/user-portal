import ItemForm from '../../../components/ItemForm/ItemForm';
import { TODO_FIELD_ERROR_FINDERS } from '../../../validation/itemRules';
import './AddTodoForm.css';

const ADD_TODO_FIELDS = [{ label: 'משימה חדשה', name: 'title' }];
const ADD_TODO_BUTTON_TEXT = 'הוספה';

function buildNewTodo(title) {
  return { title, completed: false };
}

function AddTodoForm({ onAddTodo }) {
  function addNewTodo({ title }) {
    return onAddTodo(buildNewTodo(title));
  }

  return (
    <div className="add-todo-form">
      <ItemForm
        fields={ADD_TODO_FIELDS}
        fieldErrorFinders={TODO_FIELD_ERROR_FINDERS}
        submitText={ADD_TODO_BUTTON_TEXT}
        onSubmit={addNewTodo}
        shouldResetOnSuccess
      />
    </div>
  );
}

export default AddTodoForm;
