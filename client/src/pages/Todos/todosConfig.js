const COMPLETED_VALUE_OPTIONS = [
  { value: 'true', label: 'בוצע' },
  { value: 'false', label: 'לא בוצע' },
];

const TODO_SEARCH_CRITERIA = [
  { field: 'id', label: 'מספר', inputType: 'number', matchType: 'exact' },
  { field: 'title', label: 'כותרת', inputType: 'text', matchType: 'contains' },
  {
    field: 'completed',
    label: 'מצב ביצוע',
    inputType: 'select',
    matchType: 'exact',
    valueOptions: COMPLETED_VALUE_OPTIONS,
  },
];

const TODO_SORT_OPTIONS = [
  { field: 'id', label: 'מספר', compareType: 'number' },
  { field: 'title', label: 'כותרת', compareType: 'text' },
  { field: 'completed', label: 'מצב ביצוע', compareType: 'boolean' },
];

const TODO_EDITABLE_FIELDS = ['title', 'completed'];

export { TODO_SEARCH_CRITERIA, TODO_SORT_OPTIONS, TODO_EDITABLE_FIELDS };
