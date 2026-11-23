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

const RESERVED_USERNAMES = [LOGIN_SEGMENT, REGISTER_SEGMENT];

function buildUserSectionPath(username, section) {
  return `/${username}/${section}`;
}

function buildHomePath(username) {
  return buildUserSectionPath(username, HOME_SECTION);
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
  RESERVED_USERNAMES,
  buildUserSectionPath,
  buildHomePath,
};
