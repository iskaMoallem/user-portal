import { buildTextErrorFinder } from './textRules';

const ALBUM_TITLE_LABEL = 'כותרת';
const MAX_ALBUM_TITLE_LENGTH = 100;

const ALBUM_FIELD_ERROR_FINDERS = {
  title: buildTextErrorFinder(ALBUM_TITLE_LABEL, MAX_ALBUM_TITLE_LENGTH),
};

export { ALBUM_FIELD_ERROR_FINDERS };
