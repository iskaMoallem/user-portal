import { useNavigate } from 'react-router-dom';
import ErrorMessage from '../../components/ErrorMessage/ErrorMessage';
import LoadingMessage from '../../components/LoadingMessage/LoadingMessage';
import PageSection from '../../components/PageSection/PageSection';
import RetryButton from '../../components/RetryButton/RetryButton';
import SearchBar from '../../components/SearchBar/SearchBar';
import Toolbar from '../../components/Toolbar/Toolbar';
import useCurrentUser from '../../hooks/useCurrentUser';
import useItemsCollection from '../../hooks/useItemsCollection';
import usePostsRoute from '../../hooks/usePostsRoute';
import useSearchAndSort from '../../hooks/useSearchAndSort';
import getItemsOwnedByUser from '../../utils/getItemsOwnedByUser';
import isItemOwnedByUser from '../../utils/isItemOwnedByUser';
import { buildPostsListPath, buildPostPath, buildPostCommentsPath } from '../../routes/appPaths';
import PostsScopeLinks from './PostsScopeLinks/PostsScopeLinks';
import PostList from './PostList/PostList';
import PostDetails from './PostDetails/PostDetails';
import AddPostForm from './AddPostForm/AddPostForm';
import {
  POSTS_RESOURCE,
  POST_SEARCH_CRITERIA,
  POST_SORT_OPTIONS,
  POST_EDITABLE_FIELDS,
  buildNewPost,
} from './postsConfig';

const POSTS_TITLE = 'פוסטים';
const NO_POSTS_MESSAGE = 'אין פוסטים להצגה';
const NO_MATCHING_POSTS_MESSAGE = 'לא נמצאו פוסטים מתאימים';
const POST_NOT_FOUND_MESSAGE = 'הפוסט לא נמצא';
const POSTS_LIST_SETTINGS = {
  searchCriteria: POST_SEARCH_CRITERIA,
  sortOptions: POST_SORT_OPTIONS,
};

function selectScopePosts(posts, isAllPosts, currentUser) {
  return isAllPosts ? posts : getItemsOwnedByUser(posts, currentUser);
}

function findPostByRouteId(posts, routePostId) {
  return posts.find((post) => String(post.id) === routePostId);
}

function buildPostSelectionPath(username, isAllPosts, clickedPostId, selectedPostId) {
  if (clickedPostId === selectedPostId) {
    return buildPostsListPath(username, isAllPosts);
  }
  return buildPostPath(username, isAllPosts, clickedPostId);
}

function buildCommentsTogglePath(username, isAllPosts, postId, isCommentsOpen) {
  if (isCommentsOpen) {
    return buildPostPath(username, isAllPosts, postId);
  }
  return buildPostCommentsPath(username, isAllPosts, postId);
}

function Posts() {
  const navigate = useNavigate();
  const { currentUser } = useCurrentUser();
  const { isAllPosts, selectedPostId, isCommentsOpen } = usePostsRoute();

  function isPostOwnedByCurrentUser(post) {
    return isItemOwnedByUser(post, currentUser);
  }

  const {
    items: posts,
    isLoading,
    hasLoadingFailed,
    errorMessage,
    reloadItems,
    isItemLocked,
    addItem,
    updateItem,
    removeItem,
  } = useItemsCollection(POSTS_RESOURCE, {
    editableFields: POST_EDITABLE_FIELDS,
    canChangeItem: isPostOwnedByCurrentUser,
  });
  const scopePosts = selectScopePosts(posts, isAllPosts, currentUser);
  const {
    displayedItems: displayedPosts,
    searchCriterion,
    searchValue,
    changeSearchField,
    setSearchValue,
  } = useSearchAndSort(scopePosts, POSTS_LIST_SETTINGS);

  const emptyListMessage = scopePosts.length === 0 ? NO_POSTS_MESSAGE : NO_MATCHING_POSTS_MESSAGE;
  const isListReady = !isLoading && !hasLoadingFailed;
  const selectedPost = findPostByRouteId(scopePosts, selectedPostId);
  const isSelectedPostMissing = isListReady && selectedPostId !== undefined && !selectedPost;
  const postNotFoundMessage = isSelectedPostMissing ? POST_NOT_FOUND_MESSAGE : '';

  function togglePostSelection(postId) {
    navigate(buildPostSelectionPath(currentUser.username, isAllPosts, postId, selectedPost?.id));
  }

  function toggleSelectedPostComments() {
    navigate(
      buildCommentsTogglePath(currentUser.username, isAllPosts, selectedPost.id, isCommentsOpen),
    );
  }

  function openSelectedPostComments() {
    navigate(buildPostCommentsPath(currentUser.username, isAllPosts, selectedPost.id));
  }

  function addPost(formValues) {
    return addItem(buildNewPost(formValues, currentUser));
  }

  function updateSelectedPost(changedValues) {
    return updateItem(selectedPost.id, changedValues);
  }

  async function deleteSelectedPost() {
    const isDeleted = await removeItem(selectedPost.id);
    if (isDeleted) {
      navigate(buildPostsListPath(currentUser.username, isAllPosts), { replace: true });
    }
    return isDeleted;
  }

  function buildSelectedPostDetails() {
    if (!selectedPost) {
      return null;
    }
    return (
      <PostDetails
        post={selectedPost}
        isOwner={isPostOwnedByCurrentUser(selectedPost)}
        isLocked={isItemLocked(selectedPost.id)}
        isCommentsOpen={isCommentsOpen}
        onToggleComments={toggleSelectedPostComments}
        onOpenComments={openSelectedPostComments}
        onUpdatePost={updateSelectedPost}
        onDeletePost={deleteSelectedPost}
      />
    );
  }

  function buildSearchToolbar() {
    if (!isListReady) {
      return null;
    }
    return (
      <Toolbar>
        <SearchBar
          searchCriterion={searchCriterion}
          searchCriteria={POST_SEARCH_CRITERIA}
          searchValue={searchValue}
          onFieldChange={changeSearchField}
          onValueChange={setSearchValue}
        />
      </Toolbar>
    );
  }

  function buildPostsContent() {
    if (isLoading) {
      return <LoadingMessage />;
    }
    if (hasLoadingFailed) {
      return <RetryButton onRetry={reloadItems} />;
    }
    return (
      <>
        <AddPostForm onAddPost={addPost} />
        <PostList
          posts={displayedPosts}
          emptyListMessage={emptyListMessage}
          selectedPost={selectedPost}
          selectedPostDetails={buildSelectedPostDetails()}
          onToggleSelect={togglePostSelection}
        />
      </>
    );
  }

  return (
    <PageSection title={POSTS_TITLE}>
      {buildSearchToolbar()}
      <PostsScopeLinks isAllPosts={isAllPosts} />
      <ErrorMessage message={errorMessage} />
      <ErrorMessage message={postNotFoundMessage} />
      {buildPostsContent()}
    </PageSection>
  );
}

export default Posts;
