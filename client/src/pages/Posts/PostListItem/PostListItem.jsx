import './PostListItem.css';

const SELECT_TEXT = 'בחר';
const CLOSE_TEXT = 'סגור';

function buildItemClassName(isSelected) {
  return isSelected ? 'post-list-item post-list-item-selected' : 'post-list-item';
}

function PostListItem({ post, isSelected, onToggleSelect, details }) {
  const selectButtonText = isSelected ? CLOSE_TEXT : SELECT_TEXT;

  function toggleThisPost() {
    onToggleSelect(post.id);
  }

  return (
    <li className={buildItemClassName(isSelected)}>
      <div className="post-list-item-row">
        <span className="post-list-item-id">{post.id}</span>
        <span className="post-list-item-title">{post.title}</span>
        <button className="button-small button-outline"
          onClick={toggleThisPost}>
          {selectButtonText}
        </button>
      </div>
      {details}
    </li>
  );
}

export default PostListItem;
