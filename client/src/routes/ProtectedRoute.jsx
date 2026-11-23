import { Navigate, Outlet, useParams } from 'react-router-dom';
import useCurrentUser from '../hooks/useCurrentUser';
import { LOGIN_PATH, buildHomePath } from './appPaths';

function ProtectedRoute() {
  const { currentUser } = useCurrentUser();
  const { username } = useParams();

  if (!currentUser) {
    return <Navigate to={LOGIN_PATH} replace />;
  }
  if (currentUser.username !== username) {
    return <Navigate to={buildHomePath(currentUser.username)} replace />;
  }
  return <Outlet />;
}

export default ProtectedRoute;
