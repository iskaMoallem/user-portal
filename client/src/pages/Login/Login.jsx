import { useEffect, useState } from 'react';
import apiRequest from '../../api/apiRequest';
import ErrorMessage from '../../components/ErrorMessage/ErrorMessage';
import './Login.css';

function Login() {
  // בדיקה זמנית של שלב 3 – תימחק בשלב 6
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    async function printAllUsers() {
      try {
        const users = await apiRequest('GET', '/users');
        console.log(users);
      } catch (error) {
        setErrorMessage(error.message);
      }
    }
    printAllUsers();
  }, []);

  return (
    <div>
      <h1>Login</h1>
      <ErrorMessage message={errorMessage} />
    </div>
  );
}

export default Login;
