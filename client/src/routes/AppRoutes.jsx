import { Navigate, useRoutes } from 'react-router-dom';
import Login from '../pages/Login/Login';
import Register from '../pages/Register/Register';
import RegisterDetails from '../pages/RegisterDetails/RegisterDetails';
import Home from '../pages/Home/Home';
import Info from '../pages/Info/Info';

const appRoutes = [
  { path: '/', element: <Navigate to="/login" replace /> },
  { path: '/login', element: <Login /> },
  { path: '/register', element: <Register /> },
  { path: '/register/details', element: <RegisterDetails /> },
  {
    path: '/:username',
    element: <Home />,
    children: [
      { path: 'home', element: null },
      { path: 'info', element: <Info /> },
    ],
  },
];

function AppRoutes() {
  return useRoutes(appRoutes);
}

export default AppRoutes;
