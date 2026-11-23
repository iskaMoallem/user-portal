import { Navigate, Outlet } from 'react-router-dom';
import useCurrentUser from '../hooks/useCurrentUser';
import { buildHomePath } from './appPaths';

function GuestRoute() {
  const { currentUser } = useCurrentUser();

  if (currentUser) {
    return <Navigate to={buildHomePath(currentUser.username)} replace />;
  }
  return <Outlet />;
}

export default GuestRoute;
