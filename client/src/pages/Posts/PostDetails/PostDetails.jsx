import ConfirmDeleteButton from '../../../components/ConfirmDeleteButton/ConfirmDeleteButton';
import ItemForm from '../../../components/ItemForm/ItemForm';
import useInlineEdit from '../../../hooks/useInlineEdit';
import { POST_FIELD_ERROR_FINDERS } from '../../../validation/postRules';
import PostComments from '../PostComments/PostComments';
import { EDIT_POST_FIELDS } from '../postsConfig';
import './PostDetails.css';

const EDIT_TEXT = 'עריכה';
const SAVE_TEXT = 'שמור';
const SHOW_COMMENTS_TEXT = 'הצג תגובות';
const HIDE_COMMENTS_TEXT = 'הסתר תגובות';
const SMALL_BUTTON_CLASS = 'button-small';

function PostDetails({
  post,
  isOwner,
  isLocked,
  isCommentsOpen,
  onToggleComments,
  onOpenComments,
  onUpdatePost,
  onDeletePost,
}) {
  const { isEditing, startEditing, cancelEditing, saveChanges } = useInlineEdit(onUpdatePost);
  const editInitialValues = { body: post.body };
  const commentsButtonText = isCommentsOpen ? HIDE_COMMENTS_TEXT : SHOW_COMMENTS_TEXT;

  function buildBodyArea() {
    if (isEditing) {
      return (
        <ItemForm
          fields={EDIT_POST_FIELDS}
          fieldErrorFinders={POST_FIELD_ERROR_FINDERS}
          initialValues={editInitialValues}
          submitText={SAVE_TEXT}
          onSubmit={saveChanges}
          onCancel={cancelEditing}
          isLocked={isLocked}
          isStacked
          buttonClassName={SMALL_BUTTON_CLASS}
        />
      );
    }
    return <p className="post-details-body">{post.body}</p>;
  }

  function buildOwnerActions() {
    if (!isOwner || isEditing) {
      return null;
    }
    return (
      <>
        <button className="button-small button-outline" onClick={startEditing} disabled={isLocked}>
          {EDIT_TEXT}
        </button>
        <ConfirmDeleteButton onConfirmDelete={onDeletePost} isLocked={isLocked} />
      </>
    );
  }

  return (
    <div className="post-details">
      {buildBodyArea()}
      <div className="post-details-actions">
        <button className="button-small" onClick={onToggleComments}>
          {commentsButtonText}
        </button>
        {buildOwnerActions()}
      </div>
      <PostComments
        key={post.id}
        postId={post.id}
        isCommentsOpen={isCommentsOpen}
        onOpenComments={onOpenComments}
      />
    </div>
  );
}

export default PostDetails;
