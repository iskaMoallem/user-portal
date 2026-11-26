import { useState } from 'react';
import ItemForm from '../../../components/ItemForm/ItemForm';
import { PHOTO_FIELD_ERROR_FINDERS } from '../../../validation/photoRules';
import { ADD_PHOTO_FIELDS, buildNewPhoto } from '../photosConfig';
import './AddPhotoForm.css';

const ADD_PHOTO_BUTTON_TEXT = 'הוספה';
const PHOTO_ADDED_AT_END_MESSAGE = 'התמונה נוספה ותופיע בסוף האלבום';

function AddPhotoForm({ album, hasMoreItems, onAddPhoto }) {
  const [isAddedAtEndMessageShown, setIsAddedAtEndMessageShown] = useState(false);

  async function addNewPhoto(formValues) {
    setIsAddedAtEndMessageShown(false);
    const isAdded = await onAddPhoto(buildNewPhoto(formValues, album));
    setIsAddedAtEndMessageShown(isAdded && hasMoreItems);
    return isAdded;
  }

  function buildAddedAtEndMessage() {
    if (!isAddedAtEndMessageShown) {
      return null;
    }
    return <p className="add-photo-form-message">{PHOTO_ADDED_AT_END_MESSAGE}</p>;
  }

  return (
    <div className="add-photo-form">
      <ItemForm
        fields={ADD_PHOTO_FIELDS}
        fieldErrorFinders={PHOTO_FIELD_ERROR_FINDERS}
        submitText={ADD_PHOTO_BUTTON_TEXT}
        onSubmit={addNewPhoto}
        shouldResetOnSuccess
      />
      {buildAddedAtEndMessage()}
    </div>
  );
}

export default AddPhotoForm;
