import { Link } from 'react-router-dom';
import useCurrentUser from '../../../hooks/useCurrentUser';
import { buildAlbumPhotosPath } from '../../../routes/appPaths';
import './AlbumListItem.css';

const OPEN_ALBUM_TEXT = 'לתמונות';

function AlbumListItem({ album }) {
  const { currentUser } = useCurrentUser();
  const albumPhotosPath = buildAlbumPhotosPath(currentUser.username, album.id);

  return (
    <li className="album-list-item">
      <span className="album-list-item-id">{album.id}</span>
      <span className="album-list-item-title">{album.title}</span>
      <Link to={albumPhotosPath}>{OPEN_ALBUM_TEXT}</Link>
    </li>
  );
}

export default AlbumListItem;
