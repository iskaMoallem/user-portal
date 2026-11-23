import { Navigate, useLocation } from 'react-router-dom';
import { createUser } from '../../api/usersApi';
import AuthLayout from '../../components/AuthLayout/AuthLayout';
import FormField from '../../components/FormField/FormField';
import ErrorMessage from '../../components/ErrorMessage/ErrorMessage';
import useFormFields from '../../hooks/useFormFields';
import useFormSubmit from '../../hooks/useFormSubmit';
import useEnterUserHome from '../../hooks/useEnterUserHome';
import { REGISTER_PATH } from '../../routes/appPaths';
import './RegisterDetails.css';

const EMPTY_DETAILS_FORM = { name: '', email: '', phone: '', street: '', city: '', companyName: '' };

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
  const { formValues, handleFieldChange } = useFormFields(EMPTY_DETAILS_FORM);
  const enterUserHome = useEnterUserHome();

  async function saveNewUser() {
    const createdUser = await createUser(buildNewUser(credentials, formValues));
    enterUserHome(createdUser);
  }

  const { errorMessage, isSubmitting, handleSubmit } = useFormSubmit(saveNewUser);

  if (!credentials) {
    return <Navigate to={REGISTER_PATH} replace />;
  }

  return (
    <AuthLayout title="השלמת פרטים">
      <form onSubmit={handleSubmit}>
        <FormField label="שם מלא" name="name" value={formValues.name} onChange={handleFieldChange} />
        <FormField label="אימייל" name="email" type="email" value={formValues.email} onChange={handleFieldChange} />
        <FormField label="טלפון" name="phone" type="tel" value={formValues.phone} onChange={handleFieldChange} />
        <FormField label="רחוב (רשות)" name="street" value={formValues.street} onChange={handleFieldChange} isRequired={false} />
        <FormField label="עיר (רשות)" name="city" value={formValues.city} onChange={handleFieldChange} isRequired={false} />
        <FormField label="שם החברה (רשות)" name="companyName" value={formValues.companyName} onChange={handleFieldChange} isRequired={false} />
        <ErrorMessage message={errorMessage} />
        <button type="submit" disabled={isSubmitting}>סיום הרשמה</button>
      </form>
    </AuthLayout>
  );
}

export default RegisterDetails;
