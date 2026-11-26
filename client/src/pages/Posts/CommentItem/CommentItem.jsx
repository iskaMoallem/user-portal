import ConfirmDeleteButton from '../../../components/ConfirmDeleteButton/ConfirmDeleteButton';
import ItemForm from '../../../components/ItemForm/ItemForm';
import useOpenableForm from '../../../hooks/useOpenableForm';
import { COMMENT_FIELD_ERROR_FINDERS } from '../../../validation/itemRules';
import { EDIT_COMMENT_FIELDS } from '../commentsConfig';
import { EDIT_TEXT, SAVE_TEXT, SMALL_BUTTON_CLASS } from '../../../constants/buttonTexts';
import './CommentItem.css';

function CommentItem({ comment, isOwner, isLocked, onUpdateComment, onDeleteComment }) {
  function saveBody({ body }) {
    return onUpdateComment(comment.id, { body });
  }

  const { isFormOpen, openForm, closeForm, submitAndCloseForm } = useOpenableForm(saveBody);
  const editInitialValues = { body: comment.body };

  function deleteThisComment() {
    return onDeleteComment(comment.id);
  }

  function buildBodyArea() {
    if (isFormOpen) {
      return (
        <div className="comment-item-editor">
          <ItemForm
            fields={EDIT_COMMENT_FIELDS}
            fieldErrorFinders={COMMENT_FIELD_ERROR_FINDERS}
            initialValues={editInitialValues}
            submitText={SAVE_TEXT}
            onSubmit={submitAndCloseForm}
            onCancel={closeForm}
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
    if (!isOwner || isFormOpen) {
      return null;
    }
    return (
      <div className="comment-item-actions">
        <button className="button-small button-outline" onClick={openForm} disabled={isLocked}>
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
