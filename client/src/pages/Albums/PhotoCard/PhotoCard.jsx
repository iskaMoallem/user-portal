import ConfirmDeleteButton from '../../../components/ConfirmDeleteButton/ConfirmDeleteButton';
import ItemForm from '../../../components/ItemForm/ItemForm';
import useInlineEdit from '../../../hooks/useInlineEdit';
import { PHOTO_FIELD_ERROR_FINDERS } from '../../../validation/photoRules';
import { EDIT_PHOTO_FIELDS } from '../photosConfig';
import './PhotoCard.css';

const EDIT_TEXT = 'עריכה';
const SAVE_TEXT = 'שמור';
const SMALL_BUTTON_CLASS = 'button-small';

function buildPhotoAltText(photoId) {
  return `תמונה מספר ${photoId}`;
}

function PhotoCard({ photo, isLocked, onUpdatePhoto, onDeletePhoto }) {
  function saveUrl(formValues) {
    return onUpdatePhoto(photo.id, formValues);
  }

  function deleteThisPhoto() {
    return onDeletePhoto(photo.id);
  }

  const { isEditing, startEditing, cancelEditing, saveChanges } = useInlineEdit(saveUrl);
  const editInitialValues = { url: photo.url };

  function buildActionsArea() {
    if (isEditing) {
      return (
        <ItemForm
          fields={EDIT_PHOTO_FIELDS}
          fieldErrorFinders={PHOTO_FIELD_ERROR_FINDERS}
          initialValues={editInitialValues}
          submitText={SAVE_TEXT}
          onSubmit={saveChanges}
          onCancel={cancelEditing}
          isLocked={isLocked}
          isStacked
          buttonClassName={SMALL_BUTTON_CLASS}
        />
      );
    }
    return (
      <div className="photo-card-actions">
        <button
          className="button-small button-outline"
          onClick={startEditing}
          disabled={isLocked}
        >
          {EDIT_TEXT}
        </button>
        <ConfirmDeleteButton onConfirmDelete={deleteThisPhoto} isLocked={isLocked} />
      </div>
    );
  }

  return (
    <li className="photo-card">
      <img
        className="photo-card-image"
        src={photo.url}
        alt={buildPhotoAltText(photo.id)}
        loading="lazy"
      />
      {buildActionsArea()}
    </li>
  );
}

export default PhotoCard;
