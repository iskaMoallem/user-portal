import { Navigate, useRoutes } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';
import GuestRoute from './GuestRoute';
import {
  ROOT_PATH,
  LOGIN_PATH,
  REGISTER_PATH,
  REGISTER_DETAILS_PATH,
  USER_PATH,
  HOME_SECTION,
  INFO_SECTION,
  TODOS_SECTION,
  POSTS_ROUTE_PATHS,
  ALBUMS_SECTION,
  ALBUM_PHOTOS_ROUTE_PATH,
} from './appPaths';
import Login from '../pages/Login/Login';
import Register from '../pages/Register/Register';
import RegisterDetails from '../pages/RegisterDetails/RegisterDetails';
import Home from '../pages/Home/Home';
import Info from '../pages/Info/Info';
import Todos from '../pages/Todos/Todos';
import Posts from '../pages/Posts/Posts';
import Albums from '../pages/Albums/Albums';
import NotFound from '../pages/NotFound/NotFound';

const postsRoutes = POSTS_ROUTE_PATHS.map((postsRoutePath) => ({
  path: postsRoutePath,
  element: <Posts />,
}));

const appRoutes = [
  {
    element: <GuestRoute />,
    children: [
      { path: ROOT_PATH, element: <Navigate to={LOGIN_PATH} replace /> },
      { path: LOGIN_PATH, element: <Login /> },
      { path: REGISTER_PATH, element: <Register /> },
      { path: REGISTER_DETAILS_PATH, element: <RegisterDetails /> },
    ],
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: USER_PATH,
        element: <Home />,
        children: [
          { index: true, element: <Navigate to={HOME_SECTION} replace /> },
          { path: HOME_SECTION, element: null },
          { path: INFO_SECTION, element: <Info /> },
          { path: TODOS_SECTION, element: <Todos /> },
          ...postsRoutes,
          { path: ALBUMS_SECTION, element: <Albums /> },
          { path: ALBUM_PHOTOS_ROUTE_PATH, element: <Albums /> },
        ],
      },
    ],
  },
  { path: '*', element: <NotFound /> },
];

function AppRoutes() {
  return useRoutes(appRoutes);
}

export default AppRoutes;
