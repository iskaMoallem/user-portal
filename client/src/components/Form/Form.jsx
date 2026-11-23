import { Fragment } from 'react';
import FormField from '../FormField/FormField';
import ErrorMessage from '../ErrorMessage/ErrorMessage';
import useForm from '../../hooks/useForm';

function buildEmptyFormValues(fields) {
  return Object.fromEntries(fields.map((field) => [field.name, '']));
}

function Form({ fields, submitAction, submitText }) {
  const { formValues, errorMessage, isSubmitting, handleFieldChange, handleSubmit } = useForm(
    buildEmptyFormValues(fields),
    submitAction,
  );

  const fieldElements = fields.map((field) => (
    <Fragment key={field.name}>
      <FormField
        label={field.label}
        name={field.name}
        type={field.type}
        isRequired={field.isRequired}
        value={formValues[field.name]}
        onChange={handleFieldChange}
      />
      {field.renderBelow && field.renderBelow(formValues)}
    </Fragment>
  ));

  return (
    <form onSubmit={handleSubmit}>
      {fieldElements}
      <ErrorMessage message={errorMessage} />
      <button type="submit" disabled={isSubmitting}>
        {submitText}
      </button>
    </form>
  );
}

export default Form;
