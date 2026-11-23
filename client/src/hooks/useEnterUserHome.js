import { useNavigate } from 'react-router-dom';
import useCurrentUser from './useCurrentUser';
import { buildHomePath } from '../routes/appPaths';

function useEnterUserHome() {
  const { login } = useCurrentUser();
  const navigate = useNavigate();

  function enterUserHome(user) {
    login(user);
    navigate(buildHomePath(user.username), { replace: true });
  }

  return enterUserHome;
}

export default useEnterUserHome;
