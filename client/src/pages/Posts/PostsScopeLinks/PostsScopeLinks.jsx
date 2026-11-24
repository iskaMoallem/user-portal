import { Link } from 'react-router-dom';
import useCurrentUser from '../../../hooks/useCurrentUser';
import { buildPostsListPath } from '../../../routes/appPaths';
import './PostsScopeLinks.css';

const POSTS_SCOPES = [
  { label: 'הפוסטים שלי', isAllPosts: false },
  { label: 'כל הפוסטים', isAllPosts: true },
];

function buildScopeLinkClassName(isActive) {
  return isActive ? 'posts-scope-link posts-scope-link-active' : 'posts-scope-link';
}

function PostsScopeLinks({ isAllPosts }) {
  const { currentUser } = useCurrentUser();

  const scopeLinks = POSTS_SCOPES.map((scope) => (
    <Link
      key={scope.label}
      to={buildPostsListPath(currentUser.username, scope.isAllPosts)}
      className={buildScopeLinkClassName(scope.isAllPosts === isAllPosts)}
    >
      {scope.label}
    </Link>
  ));

  return <nav className="posts-scope-links">{scopeLinks}</nav>;
}

export default PostsScopeLinks;
