import ItemForm from '../../../components/ItemForm/ItemForm';
import { ALBUM_FIELD_ERROR_FINDERS } from '../../../validation/albumRules';
import { ADD_ALBUM_FIELDS } from '../albumsConfig';
import './AddAlbumForm.css';

const ADD_ALBUM_BUTTON_TEXT = 'הוספה';

function AddAlbumForm({ onAddAlbum }) {
  return (
    <div className="add-album-form">
      <ItemForm
        fields={ADD_ALBUM_FIELDS}
        fieldErrorFinders={ALBUM_FIELD_ERROR_FINDERS}
        submitText={ADD_ALBUM_BUTTON_TEXT}
        onSubmit={onAddAlbum}
        shouldResetOnSuccess
      />
    </div>
  );
}

export default AddAlbumForm;
