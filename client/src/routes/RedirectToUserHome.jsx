import { Navigate } from 'react-router-dom';
import useCurrentUser from '../hooks/useCurrentUser';
import { buildHomePath } from './appPaths';

function RedirectToUserHome() {
  const { currentUser } = useCurrentUser();

  return <Navigate to={buildHomePath(currentUser.username)} replace />;
}

export default RedirectToUserHome;
