const TIMEOUT_ERROR_NAME = 'TimeoutError';
const FIRST_SERVER_ERROR_STATUS = 500;

const NO_INTERNET_MESSAGE = 'אין חיבור לאינטרנט. בדקו את החיבור ונסו שוב.';
const SERVER_UNAVAILABLE_MESSAGE = 'לא ניתן להתחבר לשרת. בדקו שהשרת פועל ונסו שוב.';
const SERVER_TIMEOUT_MESSAGE = 'השרת לא ענה בזמן. נסו שוב.';
const SERVER_ERROR_MESSAGE = 'תקלה בשרת. נסו שוב מאוחר יותר.';
const REQUEST_FAILED_MESSAGE = 'הפעולה נכשלה. נסו שוב.';

const STATUS_MESSAGES = {
  400: 'הבקשה לא תקינה. בדקו את הנתונים ונסו שוב.',
  401: 'נדרשת התחברות מחדש.',
  403: 'אין לך הרשאה לבצע את הפעולה הזו.',
  404: 'הפריט לא נמצא. ייתכן שכבר נמחק.',
  408: SERVER_TIMEOUT_MESSAGE,
  409: 'הפריט כבר קיים.',
  429: 'נשלחו יותר מדי בקשות. המתינו רגע ונסו שוב.',
  503: 'השרת אינו זמין כרגע. נסו שוב מאוחר יותר.',
};

function findConnectionErrorMessage(error) {
  if (error.name === TIMEOUT_ERROR_NAME) {
    return SERVER_TIMEOUT_MESSAGE;
  }
  if (!navigator.onLine) {
    return NO_INTERNET_MESSAGE;
  }
  return SERVER_UNAVAILABLE_MESSAGE;
}

function findStatusErrorMessage(status) {
  if (STATUS_MESSAGES[status]) {
    return STATUS_MESSAGES[status];
  }
  if (status >= FIRST_SERVER_ERROR_STATUS) {
    return SERVER_ERROR_MESSAGE;
  }
  return REQUEST_FAILED_MESSAGE;
}

export { findConnectionErrorMessage, findStatusErrorMessage };
