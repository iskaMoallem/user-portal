const MATCH_BY_TYPE = {
  exact: (itemValue, searchValue) => String(itemValue) === searchValue,
  contains: (itemValue, searchValue) =>
    String(itemValue).toLowerCase().includes(searchValue.toLowerCase()),
};

function filterItems(items, searchCriterion, searchValue) {
  const trimmedSearchValue = searchValue.trim();
  if (trimmedSearchValue === '') {
    return items;
  }
  const isMatch = MATCH_BY_TYPE[searchCriterion.matchType];
  return items.filter((item) => isMatch(item[searchCriterion.field], trimmedSearchValue));
}

export default filterItems;
