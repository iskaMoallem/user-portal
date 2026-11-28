import ItemForm from '../../../sharedComponents/ItemForm/ItemForm';
import { TODO_FIELD_ERROR_FINDERS } from '../../../validation/itemRules';
import { ADD_TEXT } from '../../../constants/buttonTexts';
import './AddTodoForm.css';

const ADD_TODO_FIELDS = [{ label: 'משימה חדשה', name: 'title' }];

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
        submitText={ADD_TEXT}
        onSubmit={addNewTodo}
        shouldResetOnSuccess
      />
    </div>
  );
}

export default AddTodoForm;
