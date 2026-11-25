import ConfirmDeleteButton from '../../../components/ConfirmDeleteButton/ConfirmDeleteButton';
import ItemForm from '../../../components/ItemForm/ItemForm';
import useInlineEdit from '../../../hooks/useInlineEdit';
import { COMMENT_FIELD_ERROR_FINDERS } from '../../../validation/commentRules';
import { EDIT_COMMENT_FIELDS } from '../commentsConfig';
import './CommentItem.css';

const EDIT_TEXT = 'עריכה';
const SAVE_TEXT = 'שמור';
const SMALL_BUTTON_CLASS = 'button-small';

function CommentItem({ comment, isOwner, isLocked, onUpdateComment, onDeleteComment }) {
  function saveBody({ body }) {
    return onUpdateComment(comment.id, { body });
  }

  const { isEditing, startEditing, cancelEditing, saveChanges } = useInlineEdit(saveBody);
  const editInitialValues = { body: comment.body };

  function deleteThisComment() {
    return onDeleteComment(comment.id);
  }

  function buildBodyArea() {
    if (isEditing) {
      return (
        <div className="comment-item-editor">
          <ItemForm
            fields={EDIT_COMMENT_FIELDS}
            fieldErrorFinders={COMMENT_FIELD_ERROR_FINDERS}
            initialValues={editInitialValues}
            submitText={SAVE_TEXT}
            onSubmit={saveChanges}
            onCancel={cancelEditing}
            isLocked={isLocked}
            isStacked
            buttonClassName={SMALL_BUTTON_CLASS}
          />
        </div>
      );
    }
    return <p className="comment-item-body">{comment.body}</p>;
  }

  function buildOwnerActions() {
    if (!isOwner || isEditing) {
      return null;
    }
    return (
      <div className="comment-item-actions">
        <button className="button-small button-outline" onClick={startEditing} disabled={isLocked}>
          {EDIT_TEXT}
        </button>
        <ConfirmDeleteButton onConfirmDelete={deleteThisComment} isLocked={isLocked} />
      </div>
    );
  }

  return (
    <li className="comment-item">
      <p className="comment-item-title">{comment.name}</p>
      <p className="comment-item-author">{comment.email}</p>
      {buildBodyArea()}
      {buildOwnerActions()}
    </li>
  );
}

export default CommentItem;
