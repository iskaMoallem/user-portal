import FormField from '../FormField/FormField';
import SelectField from '../SelectField/SelectField';
import { toSelectOptions } from '../../utils/searchAndSort';

const SEARCH_FIELD_LABEL = 'חיפוש לפי';
const SEARCH_VALUE_LABEL = 'ערך לחיפוש';
const SEARCH_VALUE_NAME = 'searchValue';
const ALL_VALUES_OPTION = { value: '', label: 'הכל' };

function SearchBar({ searchCriterion, searchCriteria, searchValue, onFieldChange, onValueChange }) {
  function handleValueInputChange(event) {
    onValueChange(event.target.value);
  }

  function buildValueField() {
    if (searchCriterion.inputType === 'select') {
      return (
        <SelectField
          label={SEARCH_VALUE_LABEL}
          value={searchValue}
          options={[ALL_VALUES_OPTION, ...searchCriterion.valueOptions]}
          onValueChange={onValueChange}
        />
      );
    }
    return (
      <FormField
        label={SEARCH_VALUE_LABEL}
        name={SEARCH_VALUE_NAME}
        type={searchCriterion.inputType}
        value={searchValue}
        onChange={handleValueInputChange}
        isRequired={false}
      />
    );
  }

  return (
    <>
      <SelectField
        label={SEARCH_FIELD_LABEL}
        value={searchCriterion.field}
        options={toSelectOptions(searchCriteria)}
        onValueChange={onFieldChange}
      />
      {buildValueField()}
    </>
  );
}

export default SearchBar;
