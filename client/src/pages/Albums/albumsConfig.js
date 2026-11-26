const ALBUMS_RESOURCE = 'albums';

const ALBUM_SEARCH_CRITERIA = [
  { field: 'id', label: 'מספר', inputType: 'number', matchType: 'exact' },
  { field: 'title', label: 'כותרת', inputType: 'text', matchType: 'contains' },
];

const ALBUM_SORT_OPTIONS = [{ field: 'id', label: 'מספר', compareType: 'number' }];

const ADD_ALBUM_FIELDS = [{ label: 'אלבום חדש', name: 'title' }];

export { ALBUMS_RESOURCE, ALBUM_SEARCH_CRITERIA, ALBUM_SORT_OPTIONS, ADD_ALBUM_FIELDS };
