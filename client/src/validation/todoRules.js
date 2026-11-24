import { buildTextErrorFinder } from './textRules';

const TODO_TITLE_LABEL = 'כותרת';
const MAX_TODO_TITLE_LENGTH = 100;

const TODO_FIELD_ERROR_FINDERS = {
  title: buildTextErrorFinder(TODO_TITLE_LABEL, MAX_TODO_TITLE_LENGTH),
};

export { TODO_FIELD_ERROR_FINDERS };
