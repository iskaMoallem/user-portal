const COMPARE_BY_TYPE = {
  number: (firstValue, secondValue) => firstValue - secondValue,
  text: (firstValue, secondValue) => firstValue.localeCompare(secondValue),
  boolean: (firstValue, secondValue) => Number(firstValue) - Number(secondValue),
};

function sortItems(items, sortOption) {
  const compareValues = COMPARE_BY_TYPE[sortOption.compareType];
  return [...items].sort((firstItem, secondItem) =>
    compareValues(firstItem[sortOption.field], secondItem[sortOption.field]),
  );
}

export default sortItems;
