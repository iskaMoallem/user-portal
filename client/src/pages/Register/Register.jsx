import { useNavigate } from 'react-router-dom';
import { checkUsernameExists } from '../../api/usersApi';
import AuthLayout from '../../components/AuthLayout/AuthLayout';
import Form from '../../components/Form/Form';
import PasswordRequirements from '../../components/PasswordRequirements/PasswordRequirements';
import { REGISTER_FIELD_ERROR_FINDERS, findRegisterFormError } from '../../validation/registerRules';
import { LOGIN_PATH, REGISTER_DETAILS_PATH } from '../../routes/appPaths';

function renderPasswordRequirements(formValues) {
  return <PasswordRequirements password={formValues.password} />;
}

const REGISTER_FIELDS = [
  { label: 'שם משתמש', name: 'username' },
  { label: 'סיסמה', name: 'password', type: 'password', renderBelow: renderPasswordRequirements },
  { label: 'אימות סיסמה', name: 'verifyPassword', type: 'password' },
];

const SWITCH_TO_LOGIN = { question: 'כבר יש לך חשבון?', linkText: 'להתחברות', path: LOGIN_PATH };
const USERNAME_TAKEN_MESSAGE = 'שם המשתמש כבר תפוס. בחרו שם אחר';

function Register() {
  const navigate = useNavigate();

  function continueToDetails({ username, password }) {
    navigate(REGISTER_DETAILS_PATH, { state: { username, password } });
  }

  async function validateAndContinue(formValues) {
    const formError = findRegisterFormError(formValues);
    if (formError) {
      throw new Error(formError);
    }
    if (await checkUsernameExists(formValues.username)) {
      throw new Error(USERNAME_TAKEN_MESSAGE);
    }
    continueToDetails(formValues);
  }

  return (
    <AuthLayout title="הרשמה" switchLink={SWITCH_TO_LOGIN}>
      <Form
        fields={REGISTER_FIELDS}
        fieldErrorFinders={REGISTER_FIELD_ERROR_FINDERS}
        submitAction={validateAndContinue}
        submitText="המשך"
      />
    </AuthLayout>
  );
}

export default Register;
