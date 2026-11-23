const ROOT_PATH = '/';
const LOGIN_PATH = '/login';
const REGISTER_PATH = '/register';
const REGISTER_DETAILS_PATH = '/register/details';
const USER_PATH = '/:username';
const HOME_SECTION = 'home';
const INFO_SECTION = 'info';

const FIXED_TOP_LEVEL_PATHS = [LOGIN_PATH, REGISTER_PATH];

function buildHomePath(username) {
  return `/${username}/${HOME_SECTION}`;
}

export {
  ROOT_PATH,
  LOGIN_PATH,
  REGISTER_PATH,
  REGISTER_DETAILS_PATH,
  USER_PATH,
  HOME_SECTION,
  INFO_SECTION,
  FIXED_TOP_LEVEL_PATHS,
  buildHomePath,
};
