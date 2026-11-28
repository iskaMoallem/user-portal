import SearchBar from '../../../sharedComponents/SearchBar/SearchBar';
import Toolbar from '../../../sharedComponents/Toolbar/Toolbar';
import useSearchAndSort from '../../../hooks/useSearchAndSort';
import AddAlbumForm from '../AddAlbumForm/AddAlbumForm';
import AlbumList from '../AlbumList/AlbumList';
import { ALBUM_SEARCH_CRITERIA } from '../albumsConfig';

const NO_ALBUMS_MESSAGE = 'אין אלבומים להצגה';
const NO_MATCHING_ALBUMS_MESSAGE = 'לא נמצאו אלבומים מתאימים';
const ALBUM_LIST_SETTINGS = { searchCriteria: ALBUM_SEARCH_CRITERIA };

function AlbumListPage({ albums, onAddAlbum }) {
  const {
    displayedItems: displayedAlbums,
    searchCriterion,
    searchValue,
    changeSearchField,
    setSearchValue,
  } = useSearchAndSort(albums, ALBUM_LIST_SETTINGS);

  const emptyListMessage = albums.length === 0 ? NO_ALBUMS_MESSAGE : NO_MATCHING_ALBUMS_MESSAGE;

  return (
    <>
      <AddAlbumForm onAddAlbum={onAddAlbum} />
      <Toolbar>
        <SearchBar
          searchCriterion={searchCriterion}
          searchCriteria={ALBUM_SEARCH_CRITERIA}
          searchValue={searchValue}
          onFieldChange={changeSearchField}
          onValueChange={setSearchValue}
        />
      </Toolbar>
      <AlbumList albums={displayedAlbums} emptyListMessage={emptyListMessage} />
    </>
  );
}

export default AlbumListPage;
