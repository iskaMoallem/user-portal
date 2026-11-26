import { useParams } from 'react-router-dom';
import { ALBUM_ID_PARAM } from '../routes/appPaths';

function useAlbumsRoute() {
  const routeParams = useParams();
  const selectedAlbumId = routeParams[ALBUM_ID_PARAM];

  return {
    selectedAlbumId,
    isAlbumOpen: selectedAlbumId !== undefined,
  };
}

export default useAlbumsRoute;
