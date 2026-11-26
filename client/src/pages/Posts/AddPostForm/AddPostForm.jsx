import ItemForm from '../../../components/ItemForm/ItemForm';
import useInlineEdit from '../../../hooks/useInlineEdit';
import { POST_FIELD_ERROR_FINDERS } from '../../../validation/itemRules';
import { ADD_POST_FIELDS } from '../postsConfig';
import './AddPostForm.css';

const OPEN_FORM_TEXT = '+ פוסט חדש';
const FORM_TITLE = 'פוסט חדש';
const PUBLISH_BUTTON_TEXT = 'פרסום';

function AddPostForm({ onAddPost }) {
  const {
    isEditing: isFormOpen,
    startEditing: openForm,
    cancelEditing: closeForm,
    saveChanges: submitNewPost,
  } = useInlineEdit(onAddPost);

  if (!isFormOpen) {
    return (
      <button className="add-post-open-button" onClick={openForm}>
        {OPEN_FORM_TEXT}
      </button>
    );
  }

  return (
    <div className="add-post-form">
      <h3 className="add-post-form-title">{FORM_TITLE}</h3>
      <ItemForm
        fields={ADD_POST_FIELDS}
        fieldErrorFinders={POST_FIELD_ERROR_FINDERS}
        submitText={PUBLISH_BUTTON_TEXT}
        onSubmit={submitNewPost}
        onCancel={closeForm}
        isStacked
      />
    </div>
  );
}

export default AddPostForm;
