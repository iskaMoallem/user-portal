import { RESERVED_USERNAMES } from '../routes/appPaths';
import { isPasswordStrong } from './passwordRules';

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

export { findRegisterFormError };
