import { NavLink, useNavigate } from 'react-router-dom';
import useCurrentUser from '../../../hooks/useCurrentUser';
import { LOGIN_PATH, INFO_SECTION } from '../../../routes/appPaths';
import './HomeNavigation.css';

const HOME_SECTIONS = [
  { label: 'פרטים', path: INFO_SECTION, isAvailable: true },
  { label: 'משימות', path: 'todos', isAvailable: false },
  { label: 'פוסטים', path: 'posts', isAvailable: false },
  { label: 'אלבומים', path: 'albums', isAvailable: false },
];

function buildSectionLinkClassName({ isActive }) {
  return isActive ? 'home-nav-button home-nav-button-active' : 'home-nav-button';
}

function HomeNavigation() {
  const { logout } = useCurrentUser();
  const navigate = useNavigate();

  function logOutUser() {
    logout();
    navigate(LOGIN_PATH, { replace: true });
  }

  const sectionButtons = HOME_SECTIONS.map((section) =>
    section.isAvailable ? (
      <NavLink key={section.path} to={section.path} className={buildSectionLinkClassName}>
        {section.label}
      </NavLink>
    ) : (
      <button key={section.path} className="home-nav-button" disabled>
        {section.label}
      </button>
    ),
  );

  return (
    <nav className="home-nav">
      {sectionButtons}
      <button className="home-nav-button home-nav-logout" onClick={logOutUser}>
        התנתקות
      </button>
    </nav>
  );
}

export default HomeNavigation;
