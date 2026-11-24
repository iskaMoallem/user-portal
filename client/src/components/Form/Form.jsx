import { Fragment } from 'react';
import FormField from '../FormField/FormField';
import ErrorMessage from '../ErrorMessage/ErrorMessage';
import useForm from '../../hooks/useForm';

const DEFAULT_CANCEL_TEXT = 'בטל';
const CANCEL_BUTTON_CLASS = 'button-outline';

function buildEmptyFormValues(fields) {
  return Object.fromEntries(fields.map((field) => [field.name, '']));
}

function joinClassNames(...classNames) {
  return classNames.filter(Boolean).join(' ');
}

function Form({
  fields,
  submitAction,
  submitText,
  initialValues = buildEmptyFormValues(fields),
  onCancel,
  cancelText = DEFAULT_CANCEL_TEXT,
  isLocked = false,
  buttonClassName,
}) {
  const { formValues, errorMessage, isSubmitting, handleFieldChange, handleSubmit } = useForm(
    initialValues,
    submitAction,
  );

  const areButtonsDisabled = isSubmitting || isLocked;

  const fieldElements = fields.map((field) => (
    <Fragment key={field.name}>
      <FormField
        label={field.label}
        name={field.name}
        type={field.type}
        isRequired={field.isRequired}
        autoFocus={field.autoFocus}
        isDisabled={isLocked}
        value={formValues[field.name]}
        onChange={handleFieldChange}
      />
      {field.renderBelow && field.renderBelow(formValues)}
    </Fragment>
  ));

  function buildCancelButton() {
    if (!onCancel) {
      return null;
    }
    return (
      <button
        type="button"
        className={joinClassNames(buttonClassName, CANCEL_BUTTON_CLASS)}
        onClick={onCancel}
        disabled={areButtonsDisabled}
      >
        {cancelText}
      </button>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      {fieldElements}
      <ErrorMessage message={errorMessage} />
      <button type="submit" className={buttonClassName} disabled={areButtonsDisabled}>
        {submitText}
      </button>
      {buildCancelButton()}
    </form>
  );
}

export default Form;
