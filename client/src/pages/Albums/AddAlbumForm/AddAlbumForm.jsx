import ItemForm from '../../../sharedComponents/ItemForm/ItemForm';
import { ALBUM_FIELD_ERROR_FINDERS } from '../../../validation/itemRules';
import { ADD_TEXT } from '../../../constants/buttonTexts';
import { ADD_ALBUM_FIELDS } from '../albumsConfig';
import './AddAlbumForm.css';

function AddAlbumForm({ onAddAlbum }) {
  return (
    <div className="add-album-form">
      <ItemForm
        fields={ADD_ALBUM_FIELDS}
        fieldErrorFinders={ALBUM_FIELD_ERROR_FINDERS}
        submitText={ADD_TEXT}
        onSubmit={onAddAlbum}
        shouldResetOnSuccess
      />
    </div>
  );
}

export default AddAlbumForm;
