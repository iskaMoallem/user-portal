import { Navigate, useLocation } from 'react-router-dom';
import { createUser } from '../../api/usersApi';
import AuthLayout from '../../components/AuthLayout/AuthLayout';
import Form from '../../components/Form/Form';
import useEnterUserHome from '../../hooks/useEnterUserHome';
import { REGISTER_PATH } from '../../routes/appPaths';

const DETAILS_FIELDS = [
  { label: 'שם מלא', name: 'name' },
  { label: 'אימייל', name: 'email', type: 'email' },
  { label: 'טלפון', name: 'phone', type: 'tel' },
  { label: 'רחוב (רשות)', name: 'street', isRequired: false },
  { label: 'עיר (רשות)', name: 'city', isRequired: false },
  { label: 'שם החברה (רשות)', name: 'companyName', isRequired: false },
];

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
    <AuthLayout title="השלמת פרטים">
      <Form fields={DETAILS_FIELDS} submitAction={saveNewUser} submitText="סיום הרשמה" />
    </AuthLayout>
  );
}

export default RegisterDetails;
