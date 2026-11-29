import { useState } from 'react';
import { UserContext } from './UserContext';

const CURRENT_USER_STORAGE_KEY = 'currentUser';

function loadSavedUser() {
  try {
    const savedUser = localStorage.getItem(CURRENT_USER_STORAGE_KEY);
    return savedUser ? JSON.parse(savedUser) : null;
  } catch {
    localStorage.removeItem(CURRENT_USER_STORAGE_KEY);
    return null;
  }
}

function removePassword(user) {
  const userWithoutPassword = { ...user };
  delete userWithoutPassword.password;
  return userWithoutPassword;
}

function UserProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(loadSavedUser);

  function login(user) {
    const userWithoutPassword = removePassword(user);
    setCurrentUser(userWithoutPassword);
    localStorage.setItem(CURRENT_USER_STORAGE_KEY,
      JSON.stringify(userWithoutPassword));
  }

  function logout() {
    setCurrentUser(null);
    localStorage.removeItem(CURRENT_USER_STORAGE_KEY);
  }

  return (
    <UserContext.Provider value={{ currentUser, login, logout }}>
      {children}
    </UserContext.Provider>
  );
}

export default UserProvider;
