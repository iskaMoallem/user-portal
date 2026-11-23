import { useContext } from 'react';
import { UserContext } from '../context/UserContext';

function useCurrentUser() {
  return useContext(UserContext);
}

export default useCurrentUser;
