import { buildTextErrorFinder } from './textRules';

const COMMENT_BODY_LABEL = 'תגובה';
const MAX_COMMENT_BODY_LENGTH = 300;

const COMMENT_FIELD_ERROR_FINDERS = {
  body: buildTextErrorFinder(COMMENT_BODY_LABEL, MAX_COMMENT_BODY_LENGTH),
};

export { COMMENT_FIELD_ERROR_FINDERS };
