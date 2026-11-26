import { RESERVED_USERNAMES } from '../routes/appPaths';
import { isPasswordStrong } from './passwordRules';
import { buildTextErrorFinder, buildOptionalTextErrorFinder } from './textRules';

const MAX_USERNAME_LENGTH = 30;
const MAX_FULL_NAME_LENGTH = 50;
const MAX_EMAIL_LENGTH = 100;
const MAX_PHONE_LENGTH = 20;
const MAX_OPTIONAL_DETAIL_LENGTH = 50;

const USERNAME_ALLOWED_PATTERN = /^[A-Za-z0-9א-ת][A-Za-z0-9א-ת._-]*$/;
const USERNAME_INVALID_CHARACTERS_MESSAGE =
  'שם המשתמש יכול להכיל רק אותיות, ספרות, נקודה, מקף וקו תחתון, וחייב להתחיל באות או בספרה';

const findUsernameTextError = buildTextErrorFinder('שם משתמש', MAX_USERNAME_LENGTH);

function findUsernameError(username) {
  const textError = findUsernameTextError(username);
  if (textError) {
    return textError;
  }
  if (!USERNAME_ALLOWED_PATTERN.test(username)) {
    return USERNAME_INVALID_CHARACTERS_MESSAGE;
  }
  return '';
}

const REGISTER_FIELD_ERROR_FINDERS = {
  username: findUsernameError,
};

const REGISTER_DETAILS_FIELD_ERROR_FINDERS = {
  name: buildTextErrorFinder('שם מלא', MAX_FULL_NAME_LENGTH),
  email: buildTextErrorFinder('אימייל', MAX_EMAIL_LENGTH),
  phone: buildTextErrorFinder('טלפון', MAX_PHONE_LENGTH),
  street: buildOptionalTextErrorFinder('רחוב', MAX_OPTIONAL_DETAIL_LENGTH),
  city: buildOptionalTextErrorFinder('עיר', MAX_OPTIONAL_DETAIL_LENGTH),
  companyName: buildOptionalTextErrorFinder('שם החברה', MAX_OPTIONAL_DETAIL_LENGTH),
};

const PASSWORD_NOT_STRONG_MESSAGE = 'הסיסמה לא עומדת בכל הדרישות';
const PASSWORDS_DO_NOT_MATCH_MESSAGE = 'הסיסמאות אינן זהות';
const USERNAME_RESERVED_MESSAGE = 'שם המשתמש הזה שמור למערכת. בחרו שם אחר';

function isUsernameReserved(username) {
  return RESERVED_USERNAMES.includes(username.toLowerCase());
}

function findRegisterFormError({ username, password, verifyPassword }) {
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

export { REGISTER_FIELD_ERROR_FINDERS, REGISTER_DETAILS_FIELD_ERROR_FINDERS, findRegisterFormError };
