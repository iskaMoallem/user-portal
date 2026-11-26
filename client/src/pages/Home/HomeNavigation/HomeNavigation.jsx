import { NavLink, useNavigate } from 'react-router-dom';
import useCurrentUser from '../../../hooks/useCurrentUser';
import {
  LOGIN_PATH,
  HOME_SECTION,
  INFO_SECTION,
  TODOS_SECTION,
  POSTS_SECTION,
  ALBUMS_SECTION,
} from '../../../routes/appPaths';
import './HomeNavigation.css';

const LOGOUT_TEXT = 'התנתקות';

const HOME_NAVIGATION_ITEMS = [
  { label: 'דף הבית', path: HOME_SECTION },
  { label: 'פרטים', path: INFO_SECTION },
  { label: 'משימות', path: TODOS_SECTION },
  { label: 'פוסטים', path: POSTS_SECTION },
  { label: 'אלבומים', path: ALBUMS_SECTION },
];

function buildSectionLinkClassName({ isActive }) {
  return isActive ? 'home-nav-button home-nav-button-active' : 'home-nav-button';
}

function buildSectionButton(section) {
  return (
    <NavLink key={section.path} to={section.path} className={buildSectionLinkClassName}>
      {section.label}
    </NavLink>
  );
}

function HomeNavigation() {
  const { logout } = useCurrentUser();
  const navigate = useNavigate();

  function logOutUser() {
    logout();
    navigate(LOGIN_PATH, { replace: true });
  }

  const sectionButtons = HOME_NAVIGATION_ITEMS.map(buildSectionButton);

  return (
    <nav className="home-nav">
      {sectionButtons}
      <button className="home-nav-button home-nav-logout" onClick={logOutUser}>
        {LOGOUT_TEXT}
      </button>
    </nav>
  );
}

export default HomeNavigation;
