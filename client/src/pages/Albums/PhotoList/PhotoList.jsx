import PhotoCard from '../PhotoCard/PhotoCard';
import './PhotoList.css';

function PhotoList({ photos, isPhotoLocked, onUpdatePhoto, onDeletePhoto }) {
  const photoCards = photos.map((photo) => (
    <PhotoCard
      key={photo.id}
      photo={photo}
      isLocked={isPhotoLocked(photo.id)}
      onUpdatePhoto={onUpdatePhoto}
      onDeletePhoto={onDeletePhoto}
    />
  ));

  return <ul className="photo-list">{photoCards}</ul>;
}

export default PhotoList;
