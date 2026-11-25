import { Fragment } from 'react';
import FormField from '../FormField/FormField';
import ErrorMessage from '../ErrorMessage/ErrorMessage';
import useForm from '../../hooks/useForm';

const DEFAULT_CANCEL_TEXT = 'בטל';
const CANCEL_BUTTON_CLASS = 'button-outline';
const NO_FIELD_ERROR_FINDERS = {};

function buildEmptyFormValues(fields) {
  return Object.fromEntries(fields.map((field) => [field.name, '']));
}

function joinClassNames(...classNames) {
  return classNames.filter(Boolean).join(' ');
}

function trimTextValue(value) {
  return typeof value === 'string' ? value.trim() : value;
}

function trimFormValues(formValues) {
  return Object.fromEntries(
    Object.entries(formValues).map(([fieldName, value]) => [fieldName, trimTextValue(value)]),
  );
}

function findFieldError(field, formValues, fieldErrorFinders) {
  const findError = fieldErrorFinders[field.name];
  return findError ? findError(formValues[field.name]) : '';
}

function findFirstFieldError(fields, formValues, fieldErrorFinders) {
  const fieldErrors = fields.map((field) => findFieldError(field, formValues, fieldErrorFinders));
  return fieldErrors.find((fieldError) => fieldError !== '') ?? '';
}

function throwIfFormInvalid(fields, formValues, fieldErrorFinders) {
  const formError = findFirstFieldError(fields, formValues, fieldErrorFinders);
  if (formError) {
    throw new Error(formError);
  }
}

function Form({
  fields,
  submitAction,
  submitText,
  initialValues = buildEmptyFormValues(fields),
  fieldErrorFinders = NO_FIELD_ERROR_FINDERS,
  onCancel,
  cancelText = DEFAULT_CANCEL_TEXT,
  isLocked = false,
  buttonClassName,
}) {
  async function trimValidateAndSubmit(formValues, resetFormValues) {
    const trimmedFormValues = trimFormValues(formValues);
    throwIfFormInvalid(fields, trimmedFormValues, fieldErrorFinders);
    await submitAction(trimmedFormValues, resetFormValues);
  }

  const { formValues, errorMessage, isSubmitting, handleFieldChange, handleSubmit } = useForm(
    initialValues,
    trimValidateAndSubmit,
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
