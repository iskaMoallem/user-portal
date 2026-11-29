const LOGIN_SEGMENT = 'login';
const REGISTER_SEGMENT = 'register';

const ROOT_PATH = '/';
const LOGIN_PATH = `/${LOGIN_SEGMENT}`;
const REGISTER_PATH = `/${REGISTER_SEGMENT}`;
const REGISTER_DETAILS_PATH = `${REGISTER_PATH}/details`;
const USER_PATH = '/:username';

const HOME_SECTION = 'home';
const INFO_SECTION = 'info';
const TODOS_SECTION = 'todos';
const POSTS_SECTION = 'posts';
const ALBUMS_SECTION = 'albums';

const ALL_POSTS_SEGMENT = 'all';
const COMMENTS_SEGMENT = 'comments';
const POST_ID_PARAM = 'postId';
const POST_ID_ROUTE_SEGMENT = `:${POST_ID_PARAM}`;

const MY_POSTS_SCOPE_PATH = POSTS_SECTION;
const ALL_POSTS_SCOPE_PATH = `${POSTS_SECTION}/${ALL_POSTS_SEGMENT}`;

const PHOTOS_SEGMENT = 'photos';
const ALBUM_ID_PARAM = 'albumId';
const ALBUM_ID_ROUTE_SEGMENT = `:${ALBUM_ID_PARAM}`;

const RESERVED_USERNAMES = [LOGIN_SEGMENT, REGISTER_SEGMENT];

function buildUserSectionPath(username, section) {
  return `/${username}/${section}`;
}

function buildHomePath(username) {
  return buildUserSectionPath(username, HOME_SECTION);
}

function appendPostId(basePath, postId) {
  return `${basePath}/${postId}`;
}

function appendComments(basePath) {
  return `${basePath}/${COMMENTS_SEGMENT}`;
}

function buildPostCommentsRoutePath(scopePath) {
  return appendComments(appendPostId(scopePath, POST_ID_ROUTE_SEGMENT));
}

function buildScopeRoutePaths(scopePath) {
  return [
    scopePath,
    appendPostId(scopePath, POST_ID_ROUTE_SEGMENT),
    buildPostCommentsRoutePath(scopePath),
  ];
}

const POSTS_ROUTE_PATHS =
  [MY_POSTS_SCOPE_PATH, ALL_POSTS_SCOPE_PATH].flatMap(buildScopeRoutePaths);

function buildPostsListPath(username, isAllPosts) {
  const scopePath = isAllPosts ? ALL_POSTS_SCOPE_PATH : MY_POSTS_SCOPE_PATH;
  return buildUserSectionPath(username, scopePath);
}

function buildPostPath(username, isAllPosts, postId) {
  return appendPostId(buildPostsListPath(username, isAllPosts), postId);
}

function buildPostCommentsPath(username, isAllPosts, postId) {
  return appendComments(buildPostPath(username, isAllPosts, postId));
}

function buildAlbumPhotosSection(albumId) {
  return `${ALBUMS_SECTION}/${albumId}/${PHOTOS_SEGMENT}`;
}

const ALBUM_PHOTOS_ROUTE_PATH = buildAlbumPhotosSection(ALBUM_ID_ROUTE_SEGMENT);

function buildAlbumsListPath(username) {
  return buildUserSectionPath(username, ALBUMS_SECTION);
}

function buildAlbumPhotosPath(username, albumId) {
  return buildUserSectionPath(username, buildAlbumPhotosSection(albumId));
}

export {
  ROOT_PATH,
  LOGIN_PATH,
  REGISTER_PATH,
  REGISTER_DETAILS_PATH,
  USER_PATH,
  HOME_SECTION,
  INFO_SECTION,
  TODOS_SECTION,
  POSTS_SECTION,
  ALBUMS_SECTION,
  POST_ID_PARAM,
  ALBUM_ID_PARAM,
  ALBUM_PHOTOS_ROUTE_PATH,
  MY_POSTS_SCOPE_PATH,
  ALL_POSTS_SCOPE_PATH,
  POSTS_ROUTE_PATHS,
  RESERVED_USERNAMES,
  buildHomePath,
  buildPostCommentsRoutePath,
  buildPostsListPath,
  buildPostPath,
  buildPostCommentsPath,
  buildAlbumsListPath,
  buildAlbumPhotosPath,
};
