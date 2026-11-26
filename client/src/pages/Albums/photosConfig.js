const PHOTOS_RESOURCE = 'photos';
const PHOTOS_FILTER_FIELD = 'albumId';
const PHOTOS_PAGE_SIZE = 12;

const ADD_PHOTO_FIELDS = [{ label: 'כתובת של תמונה חדשה', name: 'url' }];

const EDIT_PHOTO_FIELDS = [{ name: 'url', isRequired: false, autoFocus: true }];

const PHOTO_EDITABLE_FIELDS = ['url'];

function buildNewPhoto({ url }, album) {
  return { albumId: album.id, url };
}

export {
  PHOTOS_RESOURCE,
  PHOTOS_FILTER_FIELD,
  PHOTOS_PAGE_SIZE,
  ADD_PHOTO_FIELDS,
  EDIT_PHOTO_FIELDS,
  PHOTO_EDITABLE_FIELDS,
  buildNewPhoto,
};
