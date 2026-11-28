import DeleteButton from '../../../sharedComponents/DeleteButton/DeleteButton';
import ItemForm from '../../../sharedComponents/ItemForm/ItemForm';
import useOpenableForm from '../../../hooks/useOpenableForm';
import { PHOTO_FIELD_ERROR_FINDERS } from '../../../validation/itemRules';
import { EDIT_PHOTO_FIELDS } from '../photosConfig';
import { EDIT_TEXT, SAVE_TEXT, SMALL_BUTTON_CLASS } from '../../../constants/buttonTexts';
import './PhotoCard.css';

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

  const { isFormOpen, openForm, closeForm, submitAndCloseForm } = useOpenableForm(saveUrl);
  const editInitialValues = { url: photo.url };

  function buildActionsArea() {
    if (isFormOpen) {
      return (
        <ItemForm
          fields={EDIT_PHOTO_FIELDS}
          fieldErrorFinders={PHOTO_FIELD_ERROR_FINDERS}
          initialValues={editInitialValues}
          submitText={SAVE_TEXT}
          onSubmit={submitAndCloseForm}
          onCancel={closeForm}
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
          onClick={openForm}
          disabled={isLocked}
        >
          {EDIT_TEXT}
        </button>
        <DeleteButton onConfirmDelete={deleteThisPhoto} isLocked={isLocked} />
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
