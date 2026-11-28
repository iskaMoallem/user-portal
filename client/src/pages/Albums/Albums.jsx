import { useNavigate } from 'react-router-dom';
import ErrorMessage from '../../sharedComponents/ErrorMessage/ErrorMessage';
import LoadingOrRetry from '../../sharedComponents/LoadingOrRetry/LoadingOrRetry';
import PageSection from '../../sharedComponents/PageSection/PageSection';
import useCurrentUser from '../../hooks/useCurrentUser';
import useUserResource from '../../hooks/useUserResource';
import useAlbumsRoute from '../../hooks/useAlbumsRoute';
import { findItemById } from '../../utils/itemLookup';
import { buildAlbumsListPath } from '../../routes/appPaths';
import AlbumListPage from './AlbumListPage/AlbumListPage';
import AlbumPhotosPage from './AlbumPhotosPage/AlbumPhotosPage';
import AlbumHeader from './AlbumHeader/AlbumHeader';
import { ALBUMS_RESOURCE } from './albumsConfig';

const ALBUMS_TITLE = 'אלבומים';
const ALBUM_NOT_FOUND_MESSAGE = 'האלבום לא נמצא';

function Albums() {
  const navigate = useNavigate();
  const { currentUser } = useCurrentUser();
  const { selectedAlbumId, isAlbumOpen } = useAlbumsRoute();
  const {
    items: albums,
    isLoading,
    hasLoadingFailed,
    errorMessage,
    reloadItems,
    isItemLocked,
    addItem,
    removeItem,
  } = useUserResource(ALBUMS_RESOURCE);

  const selectedAlbum = findItemById(albums, selectedAlbumId);

  async function deleteSelectedAlbum() {
    const isDeleted = await removeItem(selectedAlbum.id);
    if (isDeleted) {
      navigate(buildAlbumsListPath(currentUser.username), { replace: true });
    }
    return isDeleted;
  }

  function buildOpenAlbumView() {
    if (!selectedAlbum) {
      return (
        <>
          <AlbumHeader />
          <ErrorMessage message={ALBUM_NOT_FOUND_MESSAGE} />
        </>
      );
    }
    return (
      <AlbumPhotosPage
        key={selectedAlbum.id}
        album={selectedAlbum}
        isAlbumLocked={isItemLocked(selectedAlbum.id)}
        onDeleteAlbum={deleteSelectedAlbum}
      />
    );
  }

  function buildAlbumsContent() {
    if (isAlbumOpen) {
      return buildOpenAlbumView();
    }
    return <AlbumListPage albums={albums} onAddAlbum={addItem} />;
  }

  return (
    <PageSection title={ALBUMS_TITLE}>
      <ErrorMessage message={errorMessage} />
      <LoadingOrRetry isLoading={isLoading} hasLoadingFailed={hasLoadingFailed} onRetry={reloadItems}>
        {buildAlbumsContent()}
      </LoadingOrRetry>
    </PageSection>
  );
}

export default Albums;
