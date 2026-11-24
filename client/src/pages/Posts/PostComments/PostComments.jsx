import ErrorMessage from '../../../components/ErrorMessage/ErrorMessage';
import LoadingMessage from '../../../components/LoadingMessage/LoadingMessage';
import useCurrentUser from '../../../hooks/useCurrentUser';
import useItemsCollection from '../../../hooks/useItemsCollection';
import CommentList from '../CommentList/CommentList';
import AddCommentForm from '../AddCommentForm/AddCommentForm';
import { COMMENTS_RESOURCE, COMMENTS_FILTER_FIELD, buildNewComment } from '../commentsConfig';
import './PostComments.css';

const COMMENTS_TITLE = 'תגובות';
const NO_COMMENTS_MESSAGE = 'אין תגובות להצגה';

function PostComments({ postId, isCommentsOpen, onOpenComments }) {
  const { currentUser } = useCurrentUser();
  const {
    items: comments,
    isLoading,
    hasLoadingFailed,
    errorMessage,
    addItem,
  } = useItemsCollection(COMMENTS_RESOURCE, {
    filterField: COMMENTS_FILTER_FIELD,
    filterValue: postId,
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
      return null;
    }
    return <CommentList comments={comments} emptyListMessage={NO_COMMENTS_MESSAGE} />;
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
