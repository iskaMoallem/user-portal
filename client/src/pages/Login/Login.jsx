import { fetchUserByUsername } from '../../api/usersApi';
import AuthLayout from '../../sharedComponents/AuthLayout/AuthLayout';
import Form from '../../sharedComponents/Form/Form';
import useEnterUserHome from '../../hooks/useEnterUserHome';
import { REGISTER_PATH } from '../../routes/appPaths';

const LOGIN_FIELDS = [
  { label: 'שם משתמש', name: 'username' },
  { label: 'סיסמה', name: 'password', type: 'password' },
];

const SWITCH_TO_REGISTER = { question: 'אין לך חשבון?', linkText: 'להרשמה', path: REGISTER_PATH };
const WRONG_CREDENTIALS_MESSAGE = 'שם משתמש או סיסמה שגויים';

function isPasswordCorrect(user, password) {
  return user !== undefined && user.password === password;
}

function Login() {
  const enterUserHome = useEnterUserHome();

  async function logInUser({ username, password }) {
    const user = await fetchUserByUsername(username);
    if (!isPasswordCorrect(user, password)) {
      throw new Error(WRONG_CREDENTIALS_MESSAGE);
    }
    enterUserHome(user);
  }

  return (
    <AuthLayout title="התחברות" switchLink={SWITCH_TO_REGISTER}>
      <Form fields={LOGIN_FIELDS} submitAction={logInUser} submitText="כניסה" />
    </AuthLayout>
  );
}

export default Login;
