import { buildTextErrorFinder } from './textRules';
import { buildUrlErrorFinder } from './urlRules';

const TITLE_LABEL = 'כותרת';
const MAX_TITLE_LENGTH = 100;

const POST_BODY_LABEL = 'תוכן';
const MAX_POST_BODY_LENGTH = 500;

const COMMENT_BODY_LABEL = 'תגובה';
const MAX_COMMENT_BODY_LENGTH = 300;

const PHOTO_URL_LABEL = 'כתובת התמונה';

const findTitleError = buildTextErrorFinder(TITLE_LABEL, MAX_TITLE_LENGTH);

const TODO_FIELD_ERROR_FINDERS = {
  title: findTitleError,
};

const POST_FIELD_ERROR_FINDERS = {
  title: findTitleError,
  body: buildTextErrorFinder(POST_BODY_LABEL, MAX_POST_BODY_LENGTH),
};

const COMMENT_FIELD_ERROR_FINDERS = {
  body: buildTextErrorFinder(COMMENT_BODY_LABEL, MAX_COMMENT_BODY_LENGTH),
};

const ALBUM_FIELD_ERROR_FINDERS = {
  title: findTitleError,
};

const PHOTO_FIELD_ERROR_FINDERS = {
  url: buildUrlErrorFinder(PHOTO_URL_LABEL),
};

export {
  TODO_FIELD_ERROR_FINDERS,
  POST_FIELD_ERROR_FINDERS,
  COMMENT_FIELD_ERROR_FINDERS,
  ALBUM_FIELD_ERROR_FINDERS,
  PHOTO_FIELD_ERROR_FINDERS,
};
