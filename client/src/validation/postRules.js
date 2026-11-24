import { buildTextErrorFinder } from './textRules';

const POST_TITLE_LABEL = 'כותרת';
const POST_BODY_LABEL = 'תוכן';
const MAX_POST_TITLE_LENGTH = 100;
const MAX_POST_BODY_LENGTH = 500;

const POST_FIELD_ERROR_FINDERS = {
  title: buildTextErrorFinder(POST_TITLE_LABEL, MAX_POST_TITLE_LENGTH),
  body: buildTextErrorFinder(POST_BODY_LABEL, MAX_POST_BODY_LENGTH),
};

export { POST_FIELD_ERROR_FINDERS };
