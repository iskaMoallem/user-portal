import EmptyListMessage from '../../../components/EmptyListMessage/EmptyListMessage';
import AlbumListItem from '../AlbumListItem/AlbumListItem';
import './AlbumList.css';

function AlbumList({ albums, emptyListMessage }) {
  if (albums.length === 0) {
    return <EmptyListMessage message={emptyListMessage} />;
  }

  const albumRows = albums.map((album) => <AlbumListItem key={album.id} album={album} />);

  return <ul className="album-list">{albumRows}</ul>;
}

export default AlbumList;
