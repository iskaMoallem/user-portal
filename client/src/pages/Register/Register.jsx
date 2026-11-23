import { Link, useNavigate } from 'react-router-dom';
import { checkUsernameExists } from '../../api/usersApi';
import AuthLayout from '../../components/AuthLayout/AuthLayout';
import FormField from '../../components/FormField/FormField';
import ErrorMessage from '../../components/ErrorMessage/ErrorMessage';
import PasswordRequirements from '../../components/PasswordRequirements/PasswordRequirements';
import { isPasswordStrong } from '../../components/PasswordRequirements/passwordRequirementsList';
import useFormFields from '../../hooks/useFormFields';
import useFormSubmit from '../../hooks/useFormSubmit';
import { LOGIN_PATH, REGISTER_DETAILS_PATH, FIXED_TOP_LEVEL_PATHS } from '../../routes/appPaths';
import './Register.css';

const EMPTY_REGISTER_FORM = { username: '', password: '', verifyPassword: '' };

const PASSWORD_NOT_STRONG_MESSAGE = 'הסיסמה לא עומדת בכל הדרישות';
const PASSWORDS_DO_NOT_MATCH_MESSAGE = 'הסיסמאות אינן זהות';
const USERNAME_RESERVED_MESSAGE = 'שם המשתמש הזה שמור למערכת. בחרו שם אחר';
const USERNAME_TAKEN_MESSAGE = 'שם המשתמש כבר תפוס. בחרו שם אחר';

function isUsernameReserved(username) {
  return FIXED_TOP_LEVEL_PATHS.some((path) => path.slice(1) === username.toLowerCase());
}

function findFormError({ username, password, verifyPassword }) {
  if (!isPasswordStrong(password)) {
    return PASSWORD_NOT_STRONG_MESSAGE;
  }
  if (password !== verifyPassword) {
    return PASSWORDS_DO_NOT_MATCH_MESSAGE;
  }
  if (isUsernameReserved(username)) {
    return USERNAME_RESERVED_MESSAGE;
  }
  return '';
}

function Register() {
  const { formValues, handleFieldChange } = useFormFields(EMPTY_REGISTER_FORM);
  const navigate = useNavigate();

  function continueToDetails() {
    const { username, password } = formValues;
    navigate(REGISTER_DETAILS_PATH, { state: { username, password } });
  }

  async function validateAndContinue() {
    const formError = findFormError(formValues);
    if (formError) {
      throw new Error(formError);
    }
    if (await checkUsernameExists(formValues.username)) {
      throw new Error(USERNAME_TAKEN_MESSAGE);
    }
    continueToDetails();
  }

  const { errorMessage, isSubmitting, handleSubmit } = useFormSubmit(validateAndContinue);

  return (
    <AuthLayout title="הרשמה">
      <form onSubmit={handleSubmit}>
        <FormField label="שם משתמש" name="username" value={formValues.username} onChange={handleFieldChange} />
        <FormField label="סיסמה" name="password" type="password" value={formValues.password} onChange={handleFieldChange} />
        <PasswordRequirements password={formValues.password} />
        <FormField label="אימות סיסמה" name="verifyPassword" type="password" value={formValues.verifyPassword} onChange={handleFieldChange} />
        <ErrorMessage message={errorMessage} />
        <button type="submit" disabled={isSubmitting}>המשך</button>
      </form>
      <p>
        כבר יש לך חשבון? <Link to={LOGIN_PATH}>להתחברות</Link>
      </p>
    </AuthLayout>
  );
}

export default Register;
