import ItemForm from '../../../components/ItemForm/ItemForm';
import { COMMENT_FIELD_ERROR_FINDERS } from '../../../validation/commentRules';
import { ADD_COMMENT_FIELDS } from '../commentsConfig';
import { SMALL_BUTTON_CLASS } from '../../../components/buttonTexts';

const ADD_COMMENT_BUTTON_TEXT = 'הוספת תגובה';

function AddCommentForm({ onAddComment }) {
  return (
    <ItemForm
      fields={ADD_COMMENT_FIELDS}
      fieldErrorFinders={COMMENT_FIELD_ERROR_FINDERS}
      submitText={ADD_COMMENT_BUTTON_TEXT}
      onSubmit={onAddComment}
      shouldResetOnSuccess
      isStacked
      buttonClassName={SMALL_BUTTON_CLASS}
    />
  );
}

export default AddCommentForm;
