const MATCH_BY_TYPE = {
  exact: (itemValue, searchValue) => String(itemValue) === searchValue,
  contains: (itemValue, searchValue) =>
    String(itemValue).toLowerCase().includes(searchValue.toLowerCase()),
};

const COMPARE_BY_TYPE = {
  number: (firstValue, secondValue) => firstValue - secondValue,
  text: (firstValue, secondValue) => firstValue.localeCompare(secondValue),
  boolean: (firstValue, secondValue) => Number(firstValue) - Number(secondValue),
};

function filterItems(items, searchCriterion, searchValue) {
  const trimmedSearchValue = searchValue.trim();
  if (trimmedSearchValue === '') {
    return items;
  }
  const isMatch = MATCH_BY_TYPE[searchCriterion.matchType];
  return items.filter((item) => isMatch(item[searchCriterion.field], trimmedSearchValue));
}

function sortItems(items, sortOption) {
  const compareValues = COMPARE_BY_TYPE[sortOption.compareType];
  return [...items].sort((firstItem, secondItem) =>
    compareValues(firstItem[sortOption.field], secondItem[sortOption.field]),
  );
}

function toSelectOptions(fieldOptions) {
  return fieldOptions.map((fieldOption) => ({
    value: fieldOption.field,
    label: fieldOption.label,
  }));
}

export { filterItems, sortItems, toSelectOptions };
