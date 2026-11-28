import EmptyListMessage from '../../../sharedComponents/EmptyListMessage/EmptyListMessage';
import PostListItem from '../PostListItem/PostListItem';
import './PostList.css';

function PostList({ posts, emptyListMessage, selectedPost, selectedPostDetails, onToggleSelect }) {
  if (posts.length === 0) {
    return <EmptyListMessage message={emptyListMessage} />;
  }

  function isPostSelected(post) {
    return post.id === selectedPost?.id;
  }

  const postRows = posts.map((post) => (
    <PostListItem
      key={post.id}
      post={post}
      isSelected={isPostSelected(post)}
      onToggleSelect={onToggleSelect}
      details={isPostSelected(post) ? selectedPostDetails : null}
    />
  ));

  return <ul className="post-list">{postRows}</ul>;
}

export default PostList;
