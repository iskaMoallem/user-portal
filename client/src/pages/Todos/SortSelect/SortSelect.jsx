import SelectField from '../../../sharedComponents/SelectField/SelectField';
import { toSelectOptions } from '../../../utils/searchAndSort';

const SORT_LABEL = 'מיון לפי';

function SortSelect({ sortOptions, selectedField, onSortFieldChange }) {
  return (
    <SelectField
      label={SORT_LABEL}
      value={selectedField}
      options={toSelectOptions(sortOptions)}
      onValueChange={onSortFieldChange}
    />
  );
}

export default SortSelect;
