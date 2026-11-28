import EmptyListMessage from '../../../sharedComponents/EmptyListMessage/EmptyListMessage';
import ErrorMessage from '../../../sharedComponents/ErrorMessage/ErrorMessage';
import LoadingOrRetry from '../../../sharedComponents/LoadingOrRetry/LoadingOrRetry';
import LoadMoreButton from '../../../sharedComponents/LoadMoreButton/LoadMoreButton';
import useItemsCollection from '../../../hooks/useItemsCollection';
import AlbumHeader from '../AlbumHeader/AlbumHeader';
import AddPhotoForm from '../AddPhotoForm/AddPhotoForm';
import PhotoList from '../PhotoList/PhotoList';
import {
  PHOTOS_RESOURCE,
  PHOTOS_FILTER_FIELD,
  PHOTOS_PAGE_SIZE,
  PHOTO_EDITABLE_FIELDS,
} from '../photosConfig';

const NO_PHOTOS_MESSAGE = 'אין תמונות באלבום';
const LOAD_MORE_PHOTOS_TEXT = 'טען עוד תמונות';
const NO_MORE_PHOTOS_MESSAGE = 'אין עוד תמונות להצגה';

function AlbumPhotosPage({ album, isAlbumLocked, onDeleteAlbum }) {
  const {
    items: photos,
    isLoading,
    hasLoadingFailed,
    errorMessage,
    reloadItems,
    hasMoreItems,
    isLoadingNextPage,
    loadNextPage,
    isItemLocked,
    addItem,
    updateItem,
    removeItem,
  } = useItemsCollection(PHOTOS_RESOURCE, {
    filterField: PHOTOS_FILTER_FIELD,
    filterValue: album.id,
    pageSize: PHOTOS_PAGE_SIZE,
    editableFields: PHOTO_EDITABLE_FIELDS,
  });

  const isAlbumEmpty = photos.length === 0 && !hasMoreItems;

  function buildPhotosArea() {
    if (isAlbumEmpty) {
      return <EmptyListMessage message={NO_PHOTOS_MESSAGE} />;
    }
    return (
      <>
        <PhotoList
          photos={photos}
          isPhotoLocked={isItemLocked}
          onUpdatePhoto={updateItem}
          onDeletePhoto={removeItem}
        />
        <LoadMoreButton
          hasMoreItems={hasMoreItems}
          isLoadingNextPage={isLoadingNextPage}
          onLoadMore={loadNextPage}
          loadMoreText={LOAD_MORE_PHOTOS_TEXT}
          noMoreItemsText={NO_MORE_PHOTOS_MESSAGE}
        />
      </>
    );
  }

  function buildPhotosContent() {
    return (
      <>
        <AddPhotoForm album={album} hasMoreItems={hasMoreItems} onAddPhoto={addItem} />
        {buildPhotosArea()}
      </>
    );
  }

  return (
    <>
      <AlbumHeader album={album} isAlbumLocked={isAlbumLocked} onDeleteAlbum={onDeleteAlbum} />
      <ErrorMessage message={errorMessage} />
      <LoadingOrRetry isLoading={isLoading} hasLoadingFailed={hasLoadingFailed} onRetry={reloadItems}>
        {buildPhotosContent()}
      </LoadingOrRetry>
    </>
  );
}

export default AlbumPhotosPage;
