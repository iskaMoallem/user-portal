const COMMENTS_RESOURCE = 'comments';
const COMMENTS_FILTER_FIELD = 'postId';

const ADD_COMMENT_FIELDS = [{ name: 'body', label: 'תגובה חדשה', type: 'textarea' }];

const EDIT_COMMENT_FIELDS = [{ name: 'body', type: 'textarea', isRequired: false, autoFocus: true }];

const COMMENT_EDITABLE_FIELDS = ['body'];

function buildNewComment({ body }, postId, currentUser) {
  return {
    postId,
    userId: currentUser.id,
    name: currentUser.name,
    email: currentUser.email,
    body,
  };
}

export {
  COMMENTS_RESOURCE,
  COMMENTS_FILTER_FIELD,
  ADD_COMMENT_FIELDS,
  EDIT_COMMENT_FIELDS,
  COMMENT_EDITABLE_FIELDS,
  buildNewComment,
};
