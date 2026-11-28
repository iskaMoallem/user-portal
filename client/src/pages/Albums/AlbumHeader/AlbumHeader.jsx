import { Link } from 'react-router-dom';
import DeleteButton from '../../../sharedComponents/DeleteButton/DeleteButton';
import useCurrentUser from '../../../hooks/useCurrentUser';
import { buildAlbumsListPath } from '../../../routes/appPaths';
import './AlbumHeader.css';

const BACK_TO_ALBUMS_TEXT = 'חזרה לאלבומים';

function AlbumHeader({ album, isAlbumLocked, onDeleteAlbum }) {
  const { currentUser } = useCurrentUser();
  const albumsListPath = buildAlbumsListPath(currentUser.username);

  function buildAlbumTitleRow() {
    if (!album) {
      return null;
    }
    return (
      <div className="album-header-title-row">
        <h3 className="album-header-title">{album.title}</h3>
        <DeleteButton onConfirmDelete={onDeleteAlbum} isLocked={isAlbumLocked} />
      </div>
    );
  }

  return (
    <div className="album-header">
      <Link to={albumsListPath}>{BACK_TO_ALBUMS_TEXT}</Link>
      {buildAlbumTitleRow()}
    </div>
  );
}

export default AlbumHeader;
