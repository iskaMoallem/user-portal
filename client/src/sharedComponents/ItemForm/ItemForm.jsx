import Form from '../Form/Form';
import './ItemForm.css';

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
        fieldErrorFinders={fieldErrorFinders}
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
