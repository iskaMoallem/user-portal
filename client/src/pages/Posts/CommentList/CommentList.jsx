import EmptyListMessage from '../../../components/EmptyListMessage/EmptyListMessage';
import CommentItem from '../CommentItem/CommentItem';
import './CommentList.css';

function CommentList({ comments, emptyListMessage }) {
  if (comments.length === 0) {
    return <EmptyListMessage message={emptyListMessage} />;
  }

  const commentRows = comments.map((comment) => (
    <CommentItem key={comment.id} comment={comment} />
  ));

  return <ul className="comment-list">{commentRows}</ul>;
}

export default CommentList;
