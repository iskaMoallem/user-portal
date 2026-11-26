const FIRST_ITEM_ID = 1;

function keepFieldsWhere(fields, shouldKeepField) {
  return Object.fromEntries(
    Object.entries(fields).filter(([fieldName, fieldValue]) => shouldKeepField(fieldName, fieldValue)),
  );
}

function pickFields(fields, allowedFieldNames) {
  return keepFieldsWhere(fields, (fieldName) => allowedFieldNames.includes(fieldName));
}

function pickChangedFields(originalItem, fields) {
  return keepFieldsWhere(fields, (fieldName, fieldValue) => originalItem[fieldName] !== fieldValue);
}

function splitFetchedPage(fetchedItems, pageSize) {
  return {
    pageItems: fetchedItems.slice(0, pageSize),
    hasMoreItems: fetchedItems.length > pageSize,
  };
}

function getNextPageStartId(items) {
  if (items.length === 0) {
    return FIRST_ITEM_ID;
  }
  return items[items.length - 1].id + 1;
}

export { pickFields, pickChangedFields, splitFetchedPage, getNextPageStartId };
