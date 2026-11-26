import { buildUrlErrorFinder } from './urlRules';

const PHOTO_URL_LABEL = 'כתובת התמונה';

const PHOTO_FIELD_ERROR_FINDERS = {
  url: buildUrlErrorFinder(PHOTO_URL_LABEL),
};

export { PHOTO_FIELD_ERROR_FINDERS };
