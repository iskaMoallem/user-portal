import { Navigate, useLocation } from 'react-router-dom';
import { createUser } from '../../api/usersApi';
import AuthLayout from '../../sharedComponents/AuthLayout/AuthLayout';
import Form from '../../sharedComponents/Form/Form';
import useEnterUserHome from '../../hooks/useEnterUserHome';
import { REGISTER_PATH } from '../../routes/appPaths';
import { REGISTER_DETAILS_FIELD_ERROR_FINDERS } from '../../validation/registerRules';

const DETAILS_FIELDS = [
  { label: 'שם מלא', name: 'name' },
  { label: 'אימייל', name: 'email', type: 'email' },
  { label: 'טלפון', name: 'phone', type: 'tel' },
  { label: 'רחוב (רשות)', name: 'street', isRequired: false },
  { label: 'עיר (רשות)', name: 'city', isRequired: false },
  { label: 'שם החברה (רשות)', name: 'companyName', isRequired: false },
];

const BACK_TO_REGISTER = {
  question: 'רוצה לשנות שם משתמש או סיסמה?',
  linkText: 'חזרה להרשמה',
  path: REGISTER_PATH,
};

function buildNewUser(credentials, detailsValues) {
  const { name, email, phone, street, city, companyName } = detailsValues;
  return {
    username: credentials.username,
    password: credentials.password,
    name,
    email,
    phone,
    address: { street, city },
    company: { name: companyName },
  };
}

function RegisterDetails() {
  const { state: credentials } = useLocation();
  const enterUserHome = useEnterUserHome();

  async function saveNewUser(detailsValues) {
    const createdUser = await createUser(buildNewUser(credentials, detailsValues));
    enterUserHome(createdUser);
  }

  if (!credentials) {
    return <Navigate to={REGISTER_PATH} replace />;
  }

  return (
    <AuthLayout title="השלמת פרטים" switchLink={BACK_TO_REGISTER}>
      <Form
        fields={DETAILS_FIELDS}
        fieldErrorFinders={REGISTER_DETAILS_FIELD_ERROR_FINDERS}
        submitAction={saveNewUser}
        submitText="סיום הרשמה"
      />
    </AuthLayout>
  );
}

export default RegisterDetails;
