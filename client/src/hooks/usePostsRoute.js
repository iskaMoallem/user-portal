import { useMatch, useParams } from 'react-router-dom';
import {
  USER_PATH,
  POST_ID_PARAM,
  MY_POSTS_SCOPE_PATH,
  ALL_POSTS_SCOPE_PATH,
  buildPostCommentsRoutePath,
} from '../routes/appPaths';

function buildUserRoutePattern(routePath) {
  return `${USER_PATH}/${routePath}`;
}

const ALL_POSTS_PATTERN = buildUserRoutePattern(`${ALL_POSTS_SCOPE_PATH}/*`);
const MY_POST_COMMENTS_PATTERN = buildUserRoutePattern(
  buildPostCommentsRoutePath(MY_POSTS_SCOPE_PATH));
const ALL_POST_COMMENTS_PATTERN = buildUserRoutePattern(
  buildPostCommentsRoutePath(ALL_POSTS_SCOPE_PATH));

function usePostsRoute() {
  const routeParams = useParams();
  const allPostsMatch = useMatch(ALL_POSTS_PATTERN);
  const myPostCommentsMatch = useMatch(MY_POST_COMMENTS_PATTERN);
  const allPostCommentsMatch = useMatch(ALL_POST_COMMENTS_PATTERN);

  return {
    isAllPosts: allPostsMatch !== null,
    selectedPostId: routeParams[POST_ID_PARAM],
    isCommentsOpen: myPostCommentsMatch !== null || allPostCommentsMatch !== null,
  };
}

export default usePostsRoute;
