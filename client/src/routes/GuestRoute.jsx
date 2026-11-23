import { Outlet } from 'react-router-dom';
import useCurrentUser from '../hooks/useCurrentUser';
import RedirectToUserHome from './RedirectToUserHome';

function GuestRoute() {
  const { currentUser } = useCurrentUser();

  if (currentUser) {
    return <RedirectToUserHome />;
  }
  return <Outlet />;
}

export default GuestRoute;
