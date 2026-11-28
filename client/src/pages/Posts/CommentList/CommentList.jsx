import EmptyListMessage from '../../../sharedComponents/EmptyListMessage/EmptyListMessage';
import CommentItem from '../CommentItem/CommentItem';
import './CommentList.css';

function CommentList({
  comments,
  emptyListMessage,
  isCommentOwned,
  isCommentLocked,
  onUpdateComment,
  onDeleteComment,
}) {
  if (comments.length === 0) {
    return <EmptyListMessage message={emptyListMessage} />;
  }

  const commentRows = comments.map((comment) => (
    <CommentItem
      key={comment.id}
      comment={comment}
      isOwner={isCommentOwned(comment)}
      isLocked={isCommentLocked(comment.id)}
      onUpdateComment={onUpdateComment}
      onDeleteComment={onDeleteComment}
    />
  ));

  return <ul className="comment-list">{commentRows}</ul>;
}

export default CommentList;
