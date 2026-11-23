const MAX_TITLE_LENGTH = 100;

const EMPTY_TITLE_MESSAGE = 'הכותרת לא יכולה להיות ריקה';
const TITLE_HAS_EDGE_SPACES_MESSAGE = 'הכותרת לא יכולה להתחיל או להסתיים ברווח';
const TITLE_TOO_LONG_MESSAGE = `הכותרת יכולה להכיל עד ${MAX_TITLE_LENGTH} תווים`;

function findTodoTitleError(title) {
  if (title.trim() === '') {
    return EMPTY_TITLE_MESSAGE;
  }
  if (title !== title.trim()) {
    return TITLE_HAS_EDGE_SPACES_MESSAGE;
  }
  if (title.length > MAX_TITLE_LENGTH) {
    return TITLE_TOO_LONG_MESSAGE;
  }
  return '';
}

export { findTodoTitleError };
