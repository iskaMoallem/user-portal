import ErrorMessage from '../../../components/ErrorMessage/ErrorMessage';
import LoadingMessage from '../../../components/LoadingMessage/LoadingMessage';
import RetryButton from '../../../components/RetryButton/RetryButton';
import useCurrentUser from '../../../hooks/useCurrentUser';
import useItemsCollection from '../../../hooks/useItemsCollection';
import isItemOwnedByUser from '../../../utils/isItemOwnedByUser';
import CommentList from '../CommentList/CommentList';
import AddCommentForm from '../AddCommentForm/AddCommentForm';
import {
  COMMENTS_RESOURCE,
  COMMENTS_FILTER_FIELD,
  COMMENT_EDITABLE_FIELDS,
  buildNewComment,
} from '../commentsConfig';
import './PostComments.css';

const COMMENTS_TITLE = 'תגובות';
const NO_COMMENTS_MESSAGE = 'אין תגובות להצגה';

function PostComments({ postId, isCommentsOpen, onOpenComments }) {
  const { currentUser } = useCurrentUser();

  function isCommentOwnedByCurrentUser(comment) {
    return isItemOwnedByUser(comment, currentUser);
  }

  const {
    items: comments,
    isLoading,
    hasLoadingFailed,
    errorMessage,
    reloadItems,
    isItemLocked,
    addItem,
    updateItem,
    removeItem,
  } = useItemsCollection(COMMENTS_RESOURCE, {
    filterField: COMMENTS_FILTER_FIELD,
    filterValue: postId,
    editableFields: COMMENT_EDITABLE_FIELDS,
    canChangeItem: isCommentOwnedByCurrentUser,
    shouldLoad: isCommentsOpen,
  });

  async function addComment(formValues) {
    const isAdded = await addItem(buildNewComment(formValues, postId, currentUser));
    if (isAdded && !isCommentsOpen) {
      onOpenComments();
    }
    return isAdded;
  }

  function buildCommentsContent() {
    if (isLoading) {
      return <LoadingMessage />;
    }
    if (hasLoadingFailed) {
      return <RetryButton onRetry={reloadItems} />;
    }
    return (
      <CommentList
        comments={comments}
        emptyListMessage={NO_COMMENTS_MESSAGE}
        isCommentOwned={isCommentOwnedByCurrentUser}
        isCommentLocked={isItemLocked}
        onUpdateComment={updateItem}
        onDeleteComment={removeItem}
      />
    );
  }

  function buildOpenComments() {
    if (!isCommentsOpen) {
      return null;
    }
    return (
      <>
        <h4 className="post-comments-title">{COMMENTS_TITLE}</h4>
        {buildCommentsContent()}
      </>
    );
  }

  return (
    <div className="post-comments">
      {buildOpenComments()}
      <ErrorMessage message={errorMessage} />
      <AddCommentForm onAddComment={addComment} />
    </div>
  );
}

export default PostComments;
