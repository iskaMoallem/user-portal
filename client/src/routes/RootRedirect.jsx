import { Navigate } from 'react-router-dom';
import useCurrentUser from '../hooks/useCurrentUser';
import { LOGIN_PATH, buildHomePath } from './appPaths';

function RootRedirect() {
  const { currentUser } = useCurrentUser();
  const targetPath = currentUser ? buildHomePath(currentUser.username) : LOGIN_PATH;

  return <Navigate to={targetPath} replace />;
}

export default RootRedirect;
