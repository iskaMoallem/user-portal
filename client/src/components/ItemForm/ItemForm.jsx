import Form from '../Form/Form';
import './ItemForm.css';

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

function buildItemFormClassName(isStacked) {
  return isStacked ? 'item-form item-form-stacked' : 'item-form';
}

function ItemForm({
  fields,
  fieldErrorFinders,
  initialValues,
  submitText,
  onSubmit,
  onCancel,
  shouldResetOnSuccess = false,
  isLocked,
  isStacked = false,
  buttonClassName,
}) {
  async function submitItem(formValues, resetFormValues) {
    throwIfFormInvalid(fields, formValues, fieldErrorFinders);
    const isSucceeded = await onSubmit(formValues);
    if (isSucceeded && shouldResetOnSuccess) {
      resetFormValues();
    }
  }

  return (
    <div className={buildItemFormClassName(isStacked)}>
      <Form
        fields={fields}
        initialValues={initialValues}
        submitAction={submitItem}
        submitText={submitText}
        onCancel={onCancel}
        isLocked={isLocked}
        buttonClassName={buttonClassName}
      />
    </div>
  );
}

export default ItemForm;
