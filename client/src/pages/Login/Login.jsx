import { Link } from 'react-router-dom';
import { fetchUserByUsername } from '../../api/usersApi';
import AuthLayout from '../../components/AuthLayout/AuthLayout';
import FormField from '../../components/FormField/FormField';
import ErrorMessage from '../../components/ErrorMessage/ErrorMessage';
import useFormFields from '../../hooks/useFormFields';
import useFormSubmit from '../../hooks/useFormSubmit';
import useEnterUserHome from '../../hooks/useEnterUserHome';
import { REGISTER_PATH } from '../../routes/appPaths';
import './Login.css';

const EMPTY_LOGIN_FORM = { username: '', password: '' };
const WRONG_CREDENTIALS_MESSAGE = 'שם משתמש או סיסמה שגויים';

function isPasswordCorrect(user, password) {
  return user !== undefined && user.password === password;
}

function Login() {
  const { formValues, handleFieldChange } = useFormFields(EMPTY_LOGIN_FORM);
  const enterUserHome = useEnterUserHome();

  async function logInUser() {
    const user = await fetchUserByUsername(formValues.username);
    if (!isPasswordCorrect(user, formValues.password)) {
      throw new Error(WRONG_CREDENTIALS_MESSAGE);
    }
    enterUserHome(user);
  }

  const { errorMessage, isSubmitting, handleSubmit } = useFormSubmit(logInUser);

  return (
    <AuthLayout title="התחברות">
      <form onSubmit={handleSubmit}>
        <FormField label="שם משתמש" name="username" value={formValues.username} onChange={handleFieldChange} />
        <FormField label="סיסמה" name="password" type="password" value={formValues.password} onChange={handleFieldChange} />
        <ErrorMessage message={errorMessage} />
        <button type="submit" disabled={isSubmitting}>כניסה</button>
      </form>
      <p>
        אין לך חשבון? <Link to={REGISTER_PATH}>להרשמה</Link>
      </p>
    </AuthLayout>
  );
}

export default Login;
