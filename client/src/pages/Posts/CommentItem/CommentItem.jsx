import './CommentItem.css';

function CommentItem({ comment }) {
  return (
    <li className="comment-item">
      <p className="comment-item-title">{comment.name}</p>
      <p className="comment-item-author">{comment.email}</p>
      <p className="comment-item-body">{comment.body}</p>
    </li>
  );
}

export default CommentItem;
