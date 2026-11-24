const POSTS_RESOURCE = 'posts';

const POST_SEARCH_CRITERIA = [
  { field: 'id', label: 'מספר', inputType: 'number', matchType: 'exact' },
  { field: 'title', label: 'כותרת', inputType: 'text', matchType: 'contains' },
];

const POST_SORT_OPTIONS = [{ field: 'id', label: 'מספר', compareType: 'number' }];

const ADD_POST_FIELDS = [
  { name: 'title', label: 'כותרת', autoFocus: true },
  { name: 'body', label: 'תוכן', type: 'textarea' },
];

const EDIT_POST_FIELDS = [{ name: 'body', type: 'textarea', isRequired: false, autoFocus: true }];

const POST_EDITABLE_FIELDS = ['body'];

function buildNewPost({ title, body }, currentUser) {
  return { userId: currentUser.id, title, body };
}

export {
  POSTS_RESOURCE,
  POST_SEARCH_CRITERIA,
  POST_SORT_OPTIONS,
  ADD_POST_FIELDS,
  EDIT_POST_FIELDS,
  POST_EDITABLE_FIELDS,
  buildNewPost,
};
