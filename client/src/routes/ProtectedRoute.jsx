import { Navigate, Outlet, useParams } from 'react-router-dom';
import useCurrentUser from '../hooks/useCurrentUser';
import RedirectToUserHome from './RedirectToUserHome';
import { LOGIN_PATH } from './appPaths';

function ProtectedRoute() {
  const { currentUser } = useCurrentUser();
  const { username } = useParams();

  if (!currentUser) {
    return <Navigate to={LOGIN_PATH} replace />;
  }
  if (currentUser.username !== username) {
    return <RedirectToUserHome />;
  }
  return <Outlet />;
}

export default ProtectedRoute;
