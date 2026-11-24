const COMMENTS_RESOURCE = 'comments';
const COMMENTS_FILTER_FIELD = 'postId';

const ADD_COMMENT_FIELDS = [{ name: 'body', label: 'תגובה חדשה', type: 'textarea' }];

function buildNewComment({ body }, postId, currentUser) {
  return {
    postId,
    userId: currentUser.id,
    name: currentUser.name,
    email: currentUser.email,
    body,
  };
}

export { COMMENTS_RESOURCE, COMMENTS_FILTER_FIELD, ADD_COMMENT_FIELDS, buildNewComment };
